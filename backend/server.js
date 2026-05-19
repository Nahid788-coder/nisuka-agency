import 'dotenv/config';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import projectRoutes from './routes/projects.js';
import rfqRoutes from './routes/rfqs.js';
import contactRoutes from './routes/contacts.js';
import statsRoutes from './routes/stats.js';

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'helix-industrial' }));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/rfqs', rfqRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/stats', statsRoutes);

const PORT = process.env.PORT || 5007;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✓ Helix MongoDB connected');
        app.listen(PORT, () => console.log(`✓ Helix API on http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error('✗ Mongo error:', err.message);
        process.exit(1);
    });
