import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/products`)
      .then(response => {
        setProducts(response.data.products);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{
        textAlign: 'center',
        fontSize: '45px',
        marginBottom: '50px',
        fontFamily: 'Avenir, sans-serif',
        fontWeight: 'normal'
      }}>
        Product List
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px'
      }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  const [color, setColor] = useState('yellow');

  const renderStars = (rating) => {
    const num = parseFloat(rating);
    const full = Math.floor(num);
    const hasHalf = num % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < 5; i++) {
      if (i < full) stars += '★';
      else if (i === full && hasHalf) stars += '★';
      else stars += '☆';
    }
    return stars;
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <img
        src={product.images[color]}
        alt={product.name}
        style={{
          width: '100%',
          height: '250px',
          objectFit: 'contain',
          marginBottom: '15px'
        }}
      />

      <div style={{ textAlign: 'center' }}>
        <div style={{ color: '#ffd700', fontSize: '18px', marginBottom: '10px' }}>
          {renderStars(product.popularityRating)}
        </div>

        <p style={{
          fontSize: '14px',
          margin: '10px 0',
          fontFamily: 'Avenir, sans-serif'
        }}>
          {product.name}
        </p>

        <p style={{
          fontSize: '15px',
          fontWeight: '500',
          fontFamily: 'Montserrat, sans-serif',
          margin: '10px 0'
        }}>
          ${product.price.toFixed(2)} USD
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          marginTop: '15px'
        }}>
          <button
            onClick={() => setColor('yellow')}
            style={{
              width: '25px',
              height: '25px',
              borderRadius: '50%',
              backgroundColor: '#E6CA97',
              border: color === 'yellow' ? '2px solid black' : '1px solid #ccc',
              cursor: 'pointer'
            }}
          />
          <button
            onClick={() => setColor('white')}
            style={{
              width: '25px',
              height: '25px',
              borderRadius: '50%',
              backgroundColor: '#D9D9D9',
              border: color === 'white' ? '2px solid black' : '1px solid #ccc',
              cursor: 'pointer'
            }}
          />
          <button
            onClick={() => setColor('rose')}
            style={{
              width: '25px',
              height: '25px',
              borderRadius: '50%',
              backgroundColor: '#E1A4A9',
              border: color === 'rose' ? '2px solid black' : '1px solid #ccc',
              cursor: 'pointer'
            }}
          />
        </div>

        <p style={{
          fontSize: '12px',
          color: '#666',
          marginTop: '8px',
          fontFamily: 'Montserrat, sans-serif'
        }}>
          {product.popularityRating}/5
        </p>
      </div>
    </div>
  );
}

export default App;