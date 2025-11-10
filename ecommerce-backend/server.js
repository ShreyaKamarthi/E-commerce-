const express = require('express');
const cors = require('cors');
const app = express();
app.get('/', (req, res) => {
  res.send('E-commerce Backend is Running');
});


app.use(cors());
app.use(express.json());

// Demo product data
let products = [
  { id: 1, name: 'Toy Car', price: 199 },
  { id: 2, name: 'Book', price: 299 },
  { id: 3, name: 'Headphones', price: 1499 }
];

// Basic cart data (for demo, not per-user)
let cart = [];

// Products endpoint
app.get('/products', (req, res) => {
  res.json(products);
});

// Cart endpoints (add/remove, get)
app.post('/cart', (req, res) => {
  cart.push(req.body);
  res.json({ message: 'Added to cart!', cart });
});

app.get('/cart', (req, res) => {
  res.json(cart);
});

// Login endpoint (demo – always succeeds)
app.post('/login', (req, res) => {
  res.json({ success: true, username: req.body.username });
});

// Logout endpoint
app.post('/logout', (req, res) => {
  cart = []; // Clear cart for demo
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log('Backend API running on http://localhost:5000');
});
