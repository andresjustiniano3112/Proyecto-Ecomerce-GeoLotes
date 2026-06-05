import { useMemo } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  Building2,
  CalendarCheck,
  ChartNoAxesCombined,
  LogOut,
  MapPinned,
  ShieldCheck,
  UserRound
} from 'lucide-react';

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('geolotes_user'));
  } catch (_error) {
    return null;
  }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useMemo(() => getStoredUser(), []);
  const token = localStorage.getItem('geolotes_token');

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  function handleLogout() {
    localStorage.removeItem('geolotes_token');
    localStorage.removeItem('geolotes_user');
    navigate('/', { replace: true });
  }

  const roleLabel = {
    client: 'Cliente',
    company: 'Empresa',
    admin: 'Administrador'
  }[user.role] || 'Usuario';

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link className="brand" to="/">
          <span className="brand-mark">
            <MapPinned size={22} aria-hidden="true" />
          </span>
          <span>GeoLotes</span>
        </Link>

        <button className="ghost-button" type="button" onClick={handleLogout}>
          <LogOut size={18} aria-hidden="true" />
          Cerrar sesion
        </button>
      </header>

      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Centro de operaciones</p>
          <h1>Bienvenido, {user.name}</h1>
          <p>
            Gestiona proyectos, disponibilidad de lotes, reservas, contactos comerciales y reportes
            desde un espacio seguro adaptado a tu rol.
          </p>
        </div>

        <div className="session-box">
          <div className="session-avatar">
            <UserRound size={32} aria-hidden="true" />
          </div>
          <span>{roleLabel}</span>
          <strong>{user.email}</strong>
          {user.company?.name && <p>{user.company.name}</p>}
        </div>
      </section>

      <section className="dashboard-stats" aria-label="Resumen operativo">
        <article>
          <span>Proyectos activos</span>
          <strong>2</strong>
          <p>Urbanizaciones publicadas</p>
        </article>
        <article>
          <span>Lotes disponibles</span>
          <strong>34</strong>
          <p>Listos para reserva</p>
        </article>
        <article>
          <span>Reservas abiertas</span>
          <strong>8</strong>
          <p>Con seguimiento comercial</p>
        </article>
      </section>

      <section className="dashboard-grid" aria-label="Modulos del panel">
        <article>
          <MapPinned size={24} aria-hidden="true" />
          <h2>Mapa de lotes</h2>
          <p>Explora poligonos, estados, precios y detalle comercial de cada lote.</p>
        </article>

        <article>
          <CalendarCheck size={24} aria-hidden="true" />
          <h2>Reservas</h2>
          <p>Seguimiento de bloqueos temporales, clientes interesados y citas comerciales.</p>
        </article>

        <article>
          <Building2 size={24} aria-hidden="true" />
          <h2>Empresas</h2>
          <p>Gestion multi-empresa con datos separados por inmobiliaria.</p>
        </article>

        <article>
          <ChartNoAxesCombined size={24} aria-hidden="true" />
          <h2>Reportes</h2>
          <p>Indicadores de ventas, ocupacion y actividad por proyecto.</p>
        </article>
      </section>

      <section className="dashboard-note">
        <ShieldCheck size={22} aria-hidden="true" />
        <p>Acceso validado con JWT. La contrasena queda encriptada en el backend con bcrypt.</p>
      </section>
    </main>
  );
}
