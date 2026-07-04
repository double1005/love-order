const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
const DATA_FILE = path.join(__dirname, 'orders.json');

function loadOrders() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
  catch(e) { return []; }
}
function saveOrders(orders) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2), 'utf8');
}

app.get('/api/orders', (req, res) => {
  const orders = loadOrders();
  res.json(orders.slice().reverse());
});
app.post('/api/orders', (req, res) => {
  const orders = loadOrders();
  orders.push({ ...req.body, id: Date.now(), receivedAt: new Date().toISOString() });
  saveOrders(orders);
  res.json({ ok: true, id: orders[orders.length - 1].id });
});
app.delete('/api/orders', (req, res) => {
  saveOrders([]);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log('Love Order server running on port ' + PORT);
});
