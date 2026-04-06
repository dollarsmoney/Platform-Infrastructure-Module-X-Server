const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo_admin:mongo_secret@localhost:27017/products?authSource=admin';

const seedDatabase = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    console.log('Database empty, seeding products...');
    const seedProducts = [
      { name: 'Organic Fertilizer', price: 25.50, description: 'High-quality organic fertilizer for all crop types.', inventory: 100 },
      { name: 'Smart Irrigation Controller', price: 120.00, description: 'WiFi-enabled irrigation system to save water.', inventory: 50 },
      { name: 'Premium Tomato Seeds', price: 5.99, description: 'High-yield, disease-resistant tomato seeds.', inventory: 500 },
      { name: 'Soil PH Meter', price: 15.75, description: 'Digital tool to monitor soil acidity/alkalinity.', inventory: 75 },
      { name: 'Hand Cultivator', price: 12.50, description: 'Durable stainless steel tool for garden aeration.', inventory: 150 },
      { name: 'Neem Oil Insecticide', price: 18.20, description: 'Natural and effective pest control solution.', inventory: 80 }
    ];
    await Product.insertMany(seedProducts);
    console.log('Seeding complete!');
  }
};

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDatabase();
  })
  .catch(err => console.error('Could not connect to MongoDB:', err));

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new product
app.post('/api/products', async (req, res) => {
  const product = new Product({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    inventory: req.body.inventory
  });

  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update product
app.put('/api/products/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a product
app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => console.log(`Product Service running on port ${PORT}`));
