import type { RequestHandler } from 'express';

const token = process.env.AUTH_TOKEN;

if (!token) {
  console.warn('WARNING: AUTH_TOKEN is not set. All API requests will be rejected.');
}

export const requireAuth: RequestHandler = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!token || authHeader !== `Bearer ${token}`) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
};
