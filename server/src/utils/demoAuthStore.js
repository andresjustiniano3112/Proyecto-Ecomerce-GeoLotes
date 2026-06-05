import bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';

const demoUsers = new Map();

export function isDemoFallbackEnabled() {
  return process.env.AUTH_DEMO_FALLBACK !== 'false';
}

export function isDatabaseUnavailable(error) {
  return [
    'SequelizeConnectionError',
    'SequelizeConnectionRefusedError',
    'SequelizeHostNotFoundError',
    'SequelizeHostNotReachableError',
    'SequelizeConnectionTimedOutError'
  ].includes(error?.name);
}

export async function createDemoAccount(input) {
  if (demoUsers.has(input.email)) {
    const error = new Error('Ya existe una cuenta demo con ese correo.');
    error.status = 409;
    throw error;
  }

  const company = input.role === 'company'
    ? {
        id: randomUUID(),
        name: input.companyName,
        status: 'pending'
      }
    : null;

  const user = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    phone: input.phone,
    role: input.role,
    isActive: true,
    passwordHash: await bcrypt.hash(input.password, 12),
    company
  };

  demoUsers.set(input.email, user);

  return { user, company };
}

export async function validateDemoLogin(email, password) {
  const user = demoUsers.get(email);
  if (!user) {
    return null;
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  return passwordMatches ? user : null;
}
