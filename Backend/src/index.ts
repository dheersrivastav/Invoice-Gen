import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth';
import invoiceRoutes from './routes/invoice';

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL?.split(',') || ['http://localhost:5173'],
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => res.send('Invoice API running'));

app.use('/api/auth', authRoutes);
app.use('/api/invoices', invoiceRoutes);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/invoice_db';
const PORT = process.env.PORT || 4000;

mongoose.connect(MONGO_URI).then(() => {
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}).catch(err => {
  console.error('Mongo error', err);
  process.exit(1);
});
