import { Link } from 'react-router-dom';
import { ArrowLeft, MapPinned } from 'lucide-react';
import RegisterForm from '../components/RegisterForm.jsx';

export default function Register() {
  return (
    <main className="auth-page register-page">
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

        <h1>Crear cuenta</h1>
        <p>Completa tus datos para acceder como cliente o empresa inmobiliaria.</p>

        <RegisterForm />

        <p className="auth-switch">
          Ya tienes cuenta? <Link to="/login">Ingresar</Link>
        </p>
      </section>

      <aside className="auth-visual register-visual" aria-label="Beneficios del registro">
        <div className="benefit-list">
          <span>Mapa de lotes con estados</span>
          <span>Reservas con bloqueo temporal</span>
          <span>Panel multi-empresa</span>
          <span>JWT y contrasenas encriptadas</span>
        </div>
      </aside>
    </main>
  );
}
