import bcrypt from 'bcryptjs';
import { Company, sequelize, User, UserCompany } from '../models/index.js';
import { createToken } from '../utils/auth.js';
import {
  createDemoAccount,
  isDatabaseUnavailable,
  isDemoFallbackEnabled,
  validateDemoLogin
} from '../utils/demoAuthStore.js';

const VALID_ROLES = new Set(['client', 'company']);

function slugify(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function serializeUser(user, company = null) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    company
  };
}

function normalizeRegisterInput(body) {
  const { name, email, password, phone, role = 'client', companyName } = body;
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedRole = VALID_ROLES.has(role) ? role : 'client';

  if (!name || !normalizedEmail || !password) {
    return { error: { status: 400, message: 'Nombre, correo y contrasena son obligatorios.' } };
  }

  if (password.length < 8) {
    return { error: { status: 400, message: 'La contrasena debe tener al menos 8 caracteres.' } };
  }

  if (normalizedRole === 'company' && !companyName) {
    return { error: { status: 400, message: 'El nombre de la inmobiliaria es obligatorio.' } };
  }

  return {
    input: {
      name: name.trim(),
      email: normalizedEmail,
      password,
      phone,
      role: normalizedRole,
      companyName: companyName?.trim()
    }
  };
}

function canUseDemoFallback(error) {
  return isDemoFallbackEnabled() && isDatabaseUnavailable(error);
}

async function registerWithDemo(input, res) {
  const { user, company } = await createDemoAccount(input);
  return res.status(201).json({
    message: 'Cuenta creada en modo demo. PostgreSQL no esta disponible.',
    token: createToken(user),
    user: serializeUser(user, company),
    demoMode: true
  });
}

export async function register(req, res, next) {
  const { error, input } = normalizeRegisterInput(req.body);

  if (error) {
    return res.status(error.status).json({ message: error.message });
  }

  try {
    const existing = await User.findOne({ where: { email: input.email } });
    if (existing) {
      return res.status(409).json({ message: 'Ya existe una cuenta con ese correo.' });
    }

    const passwordHash = await bcrypt.hash(input.password, 12);

    const { user, company } = await sequelize.transaction(async (transaction) => {
      const createdUser = await User.create(
        {
          name: input.name,
          email: input.email,
          phone: input.phone,
          passwordHash,
          role: input.role
        },
        { transaction }
      );

      if (input.role !== 'company') {
        return { user: createdUser, company: null };
      }

      const baseSlug = slugify(input.companyName);
      const createdCompany = await Company.create(
        {
          name: input.companyName,
          slug: `${baseSlug}-${Date.now()}`,
          status: 'pending'
        },
        { transaction }
      );

      await UserCompany.create(
        {
          userId: createdUser.id,
          companyId: createdCompany.id,
          role: 'owner'
        },
        { transaction }
      );

      return {
        user: createdUser,
        company: {
          id: createdCompany.id,
          name: createdCompany.name,
          status: createdCompany.status
        }
      };
    });

    const token = createToken(user);

    return res.status(201).json({
      message: 'Cuenta creada correctamente.',
      token,
      user: serializeUser(user, company)
    });
  } catch (error) {
    if (canUseDemoFallback(error)) {
      try {
        return await registerWithDemo(input, res);
      } catch (demoError) {
        return res.status(demoError.status || 500).json({ message: demoError.message });
      }
    }

    next(error);
  }
}

export async function login(req, res, next) {
  const { email, password } = req.body;
  const normalizedEmail = String(email || '').trim().toLowerCase();

  try {
    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: 'Correo y contrasena son obligatorios.' });
    }

    const user = await User.findOne({
      where: { email: normalizedEmail },
      include: [{ model: Company, as: 'companies', through: { attributes: ['role'] } }]
    });

    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'Credenciales invalidas.' });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Credenciales invalidas.' });
    }

    const company = user.companies?.[0]
      ? {
          id: user.companies[0].id,
          name: user.companies[0].name,
          status: user.companies[0].status
        }
      : null;

    return res.json({
      message: 'Ingreso correcto.',
      token: createToken(user),
      user: serializeUser(user, company)
    });
  } catch (error) {
    if (canUseDemoFallback(error)) {
      const user = await validateDemoLogin(normalizedEmail, password);

      if (!user || !user.isActive) {
        return res.status(401).json({ message: 'Credenciales invalidas.' });
      }

      return res.json({
        message: 'Ingreso correcto en modo demo.',
        token: createToken(user),
        user: serializeUser(user, user.company),
        demoMode: true
      });
    }

    next(error);
  }
}
