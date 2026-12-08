import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
const ordersFile = path.join(dataDir, 'orders.json');

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json());

async function ensureStore() {
  await fs.mkdir(dataDir, { recursive: true });
  try { await fs.access(ordersFile); }
  catch { await fs.writeFile(ordersFile, '[]', 'utf8'); }
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'Espresso Cakes API' }));

app.post('/api/orders', async (req, res) => {
  const { name, phone, date = '', occasion = '', message = '' } = req.body || {};
  if (!name?.trim() || !phone?.trim()) {
    return res.status(400).json({ error: 'Name and phone number are required.' });
  }

  try {
    await ensureStore();
    const orders = JSON.parse(await fs.readFile(ordersFile, 'utf8'));
    const order = {
      id: `EC-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      occasion,
      message: String(message).trim(),
      createdAt: new Date().toISOString()
    };
    orders.push(order);
    await fs.writeFile(ordersFile, JSON.stringify(orders, null, 2), 'utf8');
    res.status(201).json({ message: 'Enquiry received.', orderId: order.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not save the enquiry.' });
  }
});

app.listen(PORT, () => console.log(`Espresso Cakes API running at http://localhost:${PORT}`));
