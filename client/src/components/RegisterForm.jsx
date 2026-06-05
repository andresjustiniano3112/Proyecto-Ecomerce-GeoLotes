import { useState } from 'react';
import { Building2, CheckCircle2, LockKeyhole, Mail, Phone, User, UserPlus } from 'lucide-react';
import { registerUser } from '../api.js';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  role: 'client',
  companyName: '',
  password: ''
};

export default function RegisterForm({ compact = false }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await registerUser(form);
      localStorage.setItem('geolotes_token', result.token);
      setStatus({
        type: 'success',
        message: 'Registro creado. Ya puedes ingresar a GeoLotes.'
      });
      setForm(initialForm);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={`auth-form ${compact ? 'compact' : ''}`} onSubmit={handleSubmit}>
      <label>
        <span>Nombre completo</span>
        <div className="input-wrap">
          <User size={18} aria-hidden="true" />
          <input name="name" value={form.name} onChange={handleChange} placeholder="Andres Vargas" required />
        </div>
      </label>

      <label>
        <span>Correo electronico</span>
        <div className="input-wrap">
          <Mail size={18} aria-hidden="true" />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="andres@email.com" required />
        </div>
      </label>

      <label>
        <span>Telefono</span>
        <div className="input-wrap">
          <Phone size={18} aria-hidden="true" />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+591 70000000" />
        </div>
      </label>

      <label>
        <span>Tipo de cuenta</span>
        <div className="segmented-control">
          <button
            type="button"
            className={form.role === 'client' ? 'active' : ''}
            onClick={() => setForm((current) => ({ ...current, role: 'client' }))}
          >
            Cliente
          </button>
          <button
            type="button"
            className={form.role === 'company' ? 'active' : ''}
            onClick={() => setForm((current) => ({ ...current, role: 'company' }))}
          >
            Empresa
          </button>
        </div>
      </label>

      {form.role === 'company' && (
        <label>
          <span>Nombre de la inmobiliaria</span>
          <div className="input-wrap">
            <Building2 size={18} aria-hidden="true" />
            <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="Inmobiliaria Los Pinos" required />
          </div>
        </label>
      )}

      <label>
        <span>Contrasena</span>
        <div className="input-wrap">
          <LockKeyhole size={18} aria-hidden="true" />
          <input name="password" type="password" minLength="8" value={form.password} onChange={handleChange} placeholder="Minimo 8 caracteres" required />
        </div>
      </label>

      {status.message && (
        <p className={`form-status ${status.type}`}>
          {status.type === 'success' && <CheckCircle2 size={18} aria-hidden="true" />}
          {status.message}
        </p>
      )}

      <button className="primary-button full" type="submit" disabled={loading}>
        <UserPlus size={18} aria-hidden="true" />
        {loading ? 'Creando cuenta...' : 'Registrarme'}
      </button>
    </form>
  );
}
