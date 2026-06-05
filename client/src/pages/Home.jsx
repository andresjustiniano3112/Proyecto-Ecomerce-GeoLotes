import { Link } from 'react-router-dom';
import {
  Building2,
  CalendarCheck,
  ChartNoAxesCombined,
  FileText,
  Layers3,
  LockKeyhole,
  MapPinned,
  ScanLine,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import Header from '../components/Header.jsx';
import MapPreview from '../components/MapPreview.jsx';
import RegisterForm from '../components/RegisterForm.jsx';

const features = [
  {
    icon: MapPinned,
    title: 'Mapa con lotes por estado',
    text: 'Los clientes exploran lotes disponibles, reservados y vendidos con colores claros y detalle por parcela.'
  },
  {
    icon: ScanLine,
    title: 'Importacion KML',
    text: 'Cada empresa podra cargar poligonos desde KML y convertirlos a geometria para el mapa comercial.'
  },
  {
    icon: CalendarCheck,
    title: 'Reservas y leads',
    text: 'El sistema registra interesados, bloqueos temporales, citas y seguimiento comercial.'
  },
  {
    icon: ShieldCheck,
    title: 'Roles seguros',
    text: 'JWT, permisos por rol y separacion multi-empresa para cliente, inmobiliaria y administrador.'
  },
  {
    icon: FileText,
    title: 'Pagos y comprobantes',
    text: 'Flujo de reserva con QR, confirmacion de pago y comprobante digital para el cliente.'
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Reportes',
    text: 'Indicadores de ventas, ocupacion y actividad por empresa o desde administracion global.'
  }
];

const roles = [
  {
    title: 'Cliente',
    copy: 'Explora proyectos, revisa dimensiones y precio, registra interes y reserva lotes.'
  },
  {
    title: 'Empresa',
    copy: 'Administra urbanizaciones, lotes, precios, estados, fotos, leads y citas.'
  },
  {
    title: 'Administrador',
    copy: 'Gestiona empresas, usuarios, monitoreo global, auditoria y reportes generales.'
  }
];

export default function Home() {
  return (
    <div className="app-shell">
      <Header />

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Plataforma multi-empresa de venta de lotes</p>
            <h1>GeoLotes convierte urbanizaciones en mapas comerciales listos para reservar.</h1>
            <p className="hero-text">
              Una plataforma web para inmobiliarias que necesitan publicar proyectos, visualizar lotes por estado,
              captar clientes y gestionar reservas con seguridad desde un solo lugar.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#registro">
                <UserPlus size={18} aria-hidden="true" />
                Solicitar acceso
              </a>
              <Link className="ghost-button" to="/login">
                <LockKeyhole size={18} aria-hidden="true" />
                Ingresar al panel
              </Link>
            </div>
            <div className="hero-metrics" aria-label="Indicadores operativos">
              <span><strong>3</strong> roles</span>
              <span><strong>20+</strong> lotes por proyecto</span>
              <span><strong>KML</strong> a mapa</span>
            </div>
          </div>

          <MapPreview />
        </section>

        <section className="project-strip" id="proyectos">
          <div>
            <p className="eyebrow">Operacion comercial</p>
            <h2>Venta de lotes con control por empresa</h2>
          </div>
          <p>
            GeoLotes centraliza la gestion de varias inmobiliarias dentro de una misma plataforma.
            Cada empresa opera sus propios proyectos, lotes, reservas y clientes con informacion separada y trazable.
          </p>
        </section>

        <section className="feature-section" id="funciones">
          <div className="section-heading">
            <p className="eyebrow">Funciones principales</p>
            <h2>Todo lo esencial para mostrar, reservar y administrar lotes.</h2>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="feature-card" key={feature.title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="roles-section" id="roles">
          <div className="section-heading compact-heading">
            <p className="eyebrow">Flujo por rol</p>
            <h2>Una entrada clara para cada tipo de usuario.</h2>
          </div>

          <div className="role-grid">
            {roles.map((role, index) => (
              <article className="role-card" key={role.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{role.title}</h3>
                <p>{role.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="architecture-section">
          <div>
            <p className="eyebrow">Arquitectura segura</p>
            <h2>Infraestructura preparada para Node, Express, PostgreSQL, Sequelize y JWT.</h2>
          </div>
          <div className="architecture-list" aria-label="Tecnologias de la plataforma">
            <span><Building2 size={18} aria-hidden="true" /> Multi-tenant</span>
            <span><Layers3 size={18} aria-hidden="true" /> Sequelize models</span>
            <span><ShieldCheck size={18} aria-hidden="true" /> JWT + bcrypt</span>
            <span><MapPinned size={18} aria-hidden="true" /> GeoJSON/KML integrado</span>
          </div>
        </section>

        <section className="register-section" id="registro">
          <div className="register-copy">
            <p className="eyebrow">Registro</p>
            <h2>Crea tu cuenta para acceder a GeoLotes.</h2>
            <p>
              Registrate como cliente para reservar lotes o como empresa inmobiliaria para gestionar
              proyectos, disponibilidad, contactos y operaciones comerciales.
            </p>
          </div>

          <div className="auth-card">
            <RegisterForm compact />
          </div>
        </section>
      </main>
    </div>
  );
}
