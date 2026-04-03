import express from 'express';
import cors from 'cors';
import taskRoutes from './routes/tasks';
import { requireAuth } from './middleware/auth';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Public login endpoint — no auth required
app.post('/api/login', (req, res) => {
  const { password } = req.body as { password?: string };
  const token = process.env.AUTH_TOKEN;
  if (!token || password !== token) {
    res.status(401).json({ error: 'Invalid password' });
    return;
  }
  res.json({ token });
});

app.use('/api/tasks', requireAuth, taskRoutes);

// Error handler must be registered last
app.use(errorHandler);

app.listen(Number(PORT), '127.0.0.1', () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
