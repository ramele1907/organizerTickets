import type { ErrorRequestHandler } from 'express';

// Express requires the 4-argument signature to recognize this as an error handler.
// Do not remove the unused `_next` parameter.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  const status = (err as { status?: number }).status ?? 500;
  res.status(status).json({ error: (err as Error).message ?? 'Internal Server Error' });
};
