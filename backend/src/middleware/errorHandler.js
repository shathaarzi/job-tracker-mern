import mongoose from 'mongoose';

export function notFoundHandler(req, res) {
  res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof mongoose.Error.ValidationError) {
    const details = Object.values(err.errors || {}).map((e) => e.message);
    return res.status(400).json({
      success: false,
      error: details[0] || 'Validation failed',
      details,
    });
  }

  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      error: `Invalid ${err.path || 'ID'} format`,
    });
  }

  if (err.code === 11000) {
    const keyObj = err.keyValue || err.keyPattern || {};
    const field = Object.keys(keyObj)[0] || 'field';
    return res.status(409).json({ success: false, error: `${field} is already registered` });
  }

  console.error('Server error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
}