import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, LockKeyhole, LogIn, Mail, MapPinned } from 'lucide-react';
import { loginUser } from '../api.js';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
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
      const result = await loginUser(form);
      localStorage.setItem('geolotes_token', result.token);
      localStorage.setItem('geolotes_user', JSON.stringify(result.user));
      navigate('/panel', { replace: true });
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
    <main className="auth-page">
      <section className="auth-panel">
        <Link className="back-link" to="/">
          <ArrowLeft size={18} aria-hidden="true" />
          Volver al inicio
        </Link>

        <div className="auth-brand">
          <span className="brand-mark">
            <MapPinned size={22} aria-hidden="true" />
          </span>
          <span>GeoLotes</span>
        </div>

        <h1>Ingreso al panel</h1>
        <p>Accede a tus proyectos, reservas y herramientas de gestion segun tu rol.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            <span>Correo electronico</span>
            <div className="input-wrap">
              <Mail size={18} aria-hidden="true" />
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="andres@email.com" required />
            </div>
          </label>

          <label>
            <span>Contrasena</span>
            <div className="input-wrap">
              <LockKeyhole size={18} aria-hidden="true" />
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Tu contrasena" required />
            </div>
          </label>

          {status.message && (
            <p className={`form-status ${status.type}`}>
              {status.message}
            </p>
          )}

          <button className="primary-button full" type="submit" disabled={loading}>
            <LogIn size={18} aria-hidden="true" />
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <p className="auth-switch">
          No tienes cuenta? <Link to="/registro">Registrate</Link>
        </p>
      </section>

      <aside className="auth-visual" aria-label="Resumen de plataforma">
        <div className="auth-map">
          <span className="pin one" />
          <span className="pin two" />
          <span className="pin three" />
          <div className="auth-route" />
        </div>
        <div>
          <p className="eyebrow">Operacion inmobiliaria</p>
          <h2>Mapa, reservas y paneles en una sola experiencia.</h2>
        </div>
      </aside>
    </main>
  );
}
