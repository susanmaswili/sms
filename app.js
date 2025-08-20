import Fastify from 'fastify';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import studentRoutes from './routes/studentRoutes.js';
import feeRoutes from './routes/feesRoutes.js';
import gradeRoutes from './routes/gradesRoutes.js';
import reportRoutes from './routes/reportsRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

import fastifyCors from '@fastify/cors';
import fastifyMultipart from '@fastify/multipart'; // ✅ multipart support
import fastifyFormbody from '@fastify/formbody';
import fastifyStatic from '@fastify/static';

dotenv.config();

const fastify = Fastify({ logger: true });

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ✅ Register required plugins
fastify.register(fastifyMultipart); // handles multipart/form-data
fastify.register(fastifyFormbody);  // handles urlencoded form data

// ✅ CORS
fastify.register(fastifyCors, {
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
})

// ✅ Static file serving
fastify.register(fastifyStatic, {
  root: path.join(__dirname, 'uploads'),
  prefix: '/uploads/',
});

// ✅ Routes
fastify.register(authRoutes);
fastify.register(studentRoutes);
fastify.register(feeRoutes);
fastify.register(gradeRoutes);
fastify.register(reportRoutes);
fastify.register(userRoutes);

// ✅ Start server
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected.');

    await sequelize.sync({ alter: false });
    console.log('Database synced.');

    await fastify.listen({ port: PORT });
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
})();
