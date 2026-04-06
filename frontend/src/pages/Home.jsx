import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="hero animate-fade-in">
      <h1>The Future of Digital Commerce</h1>
      <p>
        Experience a premium shopping platform built on a scalable microservices architecture.
        Fast, reliable, and beautifully designed.
      </p>
      <div className="flex-center" style={{ gap: '1rem', marginTop: '2rem' }}>
        <Link to="/shop" className="btn btn-primary">Explore Products</Link>
        <Link to="/register" className="btn btn-outline">Join Now</Link>
      </div>

      <div className="grid-3 animate-fade-in delay-2" style={{ marginTop: '6rem', textAlign: 'left' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#a5b4fc', fontSize: '1.2rem' }}>Microservices Driven</h3>
          <p style={{ fontSize: '0.9rem' }}>Powered by Go, Python, Node, and Java working in harmony across diverse databases.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#a5b4fc', fontSize: '1.2rem' }}>Lightning Fast</h3>
          <p style={{ fontSize: '0.9rem' }}>Vite React frontend combined with optimized backend containers for instant responses.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#a5b4fc', fontSize: '1.2rem' }}>Responsive Design</h3>
          <p style={{ fontSize: '0.9rem' }}>A premium vanilla CSS framework with glassmorphism to look stunning on any device.</p>
        </div>
      </div>
    </div>
  );
}
