import { Link } from 'react-router-dom';
import { LogIn, MapPinned, UserPlus } from 'lucide-react';

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Ir al inicio">
        <span className="brand-mark">
          <MapPinned size={22} aria-hidden="true" />
        </span>
        <span>GeoLotes</span>
      </Link>

      <nav className="desktop-nav" aria-label="Navegacion principal">
        <a href="/#proyectos">Proyectos</a>
        <a href="/#funciones">Funciones</a>
        <a href="/#roles">Roles</a>
        <a href="/#registro">Registro</a>
      </nav>

      <div className="header-actions">
        <Link className="ghost-button" to="/login">
          <LogIn size={18} aria-hidden="true" />
          Ingresar
        </Link>
        <Link className="primary-button" to="/registro">
          <UserPlus size={18} aria-hidden="true" />
          Crear cuenta
        </Link>
      </div>
    </header>
  );
}
