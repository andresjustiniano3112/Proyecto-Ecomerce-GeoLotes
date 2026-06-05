import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { sequelize } from './models/index.js';
import authRoutes from './routes/authRoutes.js';
import { isDemoFallbackEnabled } from './utils/demoAuthStore.js';

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(503).json({
      status: 'degraded',
      database: 'unavailable',
      authDemoFallback: isDemoFallbackEnabled()
    });
  }
});

app.use('/api/auth', authRoutes);

app.use((error, _req, res, _next) => {
  const isConnectionError = ['SequelizeConnectionError', 'SequelizeConnectionRefusedError'].includes(error.name);
  const status = isConnectionError ? 503 : 500;

  res.status(status).json({
    message: isConnectionError
      ? 'No se pudo conectar con PostgreSQL. Revisa las variables de entorno del backend.'
      : 'Ocurrio un error inesperado.',
    detail: process.env.NODE_ENV === 'production' ? undefined : error.message
  });
});

async function boot() {
  if (process.env.DB_SYNC === 'true') {
    await sequelize.sync({ alter: true });
    console.log('Database synced with Sequelize.');
  }

  app.listen(port, () => {
    console.log(`GeoLotes API listening on http://localhost:${port}`);
  });
}

boot().catch((error) => {
  console.error('Server startup failed:', error);
  process.exit(1);
});
