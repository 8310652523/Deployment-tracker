import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import deploymentRoutes from './routes/deployments.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/deployments', deploymentRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Central error handler: turns known errors into clear 4xx responses
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: 'Email already registered' });
  if (err.status) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

export default app;
