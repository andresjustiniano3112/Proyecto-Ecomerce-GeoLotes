# GeoLotes Prototype

Prototipo para una plataforma web multi-empresa de venta de lotes con mapa interactivo, reservas y autenticacion.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Base de datos: PostgreSQL + Sequelize
- Seguridad: JWT + bcrypt para contrasenas

## Instalacion

```bash
npm install
```

## Variables del backend

Copia `server/.env.example` a `server/.env` y ajusta tus credenciales de PostgreSQL.

```bash
cp server/.env.example server/.env
```

## Desarrollo

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:4000

Para crear las tablas durante el prototipo, usa `DB_SYNC=true` en `server/.env`.
