import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import providersRouter from './routes/providers.js';
import roundsRouter from './routes/rounds.js';
import statsRouter from './routes/stats.js';

const app = express();
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',').map(value => value.trim()).filter(Boolean);

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    // Allow non-browser clients (health checks, curl) and configured frontends only.
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin not allowed by CORS'));
  }
}));
app.use(express.json({ limit: '32kb' }));

const hasSupabaseConfig = Boolean(
  process.env.SUPABASE_URL &&
  process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !process.env.SUPABASE_SERVICE_ROLE_KEY.startsWith('sb_publishable_')
);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    app: 'Aviator Predictor Pro',
    version: '0.5.0',
    databaseConfigured: hasSupabaseConfig,
    apiSources: 'pending',
    message: hasSupabaseConfig
      ? 'Backend ready; official game data source is not connected.'
      : 'Backend ready; configure the Supabase service-role key on the server.'
  });
});

app.use('/api/providers', providersRouter);
app.use('/api/rounds', roundsRouter);
app.use('/api/stats', statsRouter);

app.use('/api', (_req, res) => res.status(404).json({ success: false, error: 'API endpoint not found' }));
app.use((err, _req, res, _next) => {
  if (err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ success: false, error: 'Origin not allowed' });
  }
  console.error('API error:', err.message);
  return res.status(500).json({ success: false, error: 'Internal server error' });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`Aviator Predictor Pro API listening on ${port}`));
