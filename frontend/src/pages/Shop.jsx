import { useState, useEffect } from 'react';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In dev: proxy routes through Vite to 8080 API gateway
    // In prod: the gateway or ingress controller will handle it
    fetch('/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        // Fallback mockup data if backend is offline to showcase the UI
        setProducts([
          { _id: '1', name: 'Wireless Headphones', price: 199.99, description: 'Premium noise-cancelling headphones.' },
          { _id: '2', name: 'Mechanical Keyboard', price: 149.50, description: 'RGB hot-swappable keyboard.' },
          { _id: '3', name: 'Gaming Monitor', price: 399.00, description: '27-inch 4K IPS display.' }
        ]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="animate-fade-in delay-1">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <h2>Available Products</h2>
        <button className="btn btn-outline" onClick={() => window.location.reload()}>Refresh</button>
      </div>

      {loading ? (
        <div className="flex-center" style={{ minHeight: '300px' }}>
          <p>Loading catalog...</p>
        </div>
      ) : (
        <div className="grid-3">
          {products.map((p) => (
            <div key={p._id} className="product-card glass-panel">
              <div className="product-image-placeholder">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <div className="product-info">
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{p.name}</h3>
                  <p style={{ fontSize: '0.85rem' }}>{p.description}</p>
                </div>
                <span className="product-price">${parseFloat(p.price).toFixed(2)}</span>
              </div>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: 'auto' }}
                onClick={() => alert(`Purchasing ${p.name}... This would call /api/orders or /api/pay!`)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
