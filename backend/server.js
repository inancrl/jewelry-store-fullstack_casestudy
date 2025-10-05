require('dotenv').config();
const express = require('express');
const cors = require('cors');
const productsData = require('./data/products.json');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


const getGoldPrice = () => {
  return 85.00; // USD per gram
};

const calculatePrice = (popularityScore, weight, goldPrice) => {
  const price = (popularityScore + 1) * weight * goldPrice;
  return parseFloat(price.toFixed(2));
};


app.get('/', (req, res) => {
  res.json({ message: 'Jewelry Store API is running!' });
});


app.get('/api/products', (req, res) => {
  try {
    const goldPrice = getGoldPrice();

    const productsWithPrices = productsData.map((product, index) => ({
      id: index,
      ...product,
      price: calculatePrice(product.popularityScore, product.weight, goldPrice),
      popularityRating: (product.popularityScore * 5).toFixed(1)
    }));

    res.json({
      success: true,
      goldPrice,
      products: productsWithPrices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});


app.get('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const productIndex = parseInt(id);

    if (productIndex < 0 || productIndex >= productsData.length) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const goldPrice = getGoldPrice();
    const product = productsData[productIndex];

    res.json({
      success: true,
      product: {
        id: productIndex,
        ...product,
        price: calculatePrice(product.popularityScore, product.weight, goldPrice),
        popularityRating: (product.popularityScore * 5).toFixed(1)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
});

app.get('/api/filter/price', (req, res) => {
  try {
    const { min, max } = req.query;
    const goldPrice = getGoldPrice();

    let productsWithPrices = productsData.map((product, index) => ({
      id: index,
      ...product,
      price: calculatePrice(product.popularityScore, product.weight, goldPrice),
      popularityRating: (product.popularityScore * 5).toFixed(1)
    }));

    if (min) {
      productsWithPrices = productsWithPrices.filter(p => p.price >= parseFloat(min));
    }
    if (max) {
      productsWithPrices = productsWithPrices.filter(p => p.price <= parseFloat(max));
    }

    res.json({
      success: true,
      products: productsWithPrices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error filtering products',
      error: error.message
    });
  }
});


app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
  console.log(` API: http://localhost:${PORT}/api/products`);
});