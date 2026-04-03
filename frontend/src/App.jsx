import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import FoodPage from './pages/FoodPage';
import PlaceDetailsPage from './pages/PlaceDetailsPage';
import InteractiveBackground from './components/InteractiveBackground';
import { Leaf, Menu, Search, X } from 'lucide-react';

const Navbar = () => (
  <header style={{
    position: 'fixed',
    top: '30px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '90%',
    maxWidth: '1300px',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 40px',
    borderRadius: '100px',
    background: 'rgba(255, 255, 255, 0.4)',
    backdropFilter: 'blur(32px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 20px 50px rgba(0,0,0,0.06)'
  }}>
    <Link to="/" style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '12px', 
      fontSize: '1.6rem', 
      fontWeight: '900', 
      color: 'var(--text-primary)',
      textDecoration: 'none',
      fontFamily: "'Playfair Display', serif"
    }}>
      <motion.div whileHover={{ rotate: 15 }}>
        <Leaf size={32} color="var(--lush-green)" fill="var(--lush-green)" />
      </motion.div>
      Mandya
    </Link>

    <nav style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
      {['Home', 'Explore', 'Food'].map((item) => (
        <Link 
          key={item}
          to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
          style={{
            color: 'var(--text-primary)',
            fontWeight: '700',
            fontSize: '0.95rem',
            textDecoration: 'none',
            letterSpacing: '0.5px',
            position: 'relative'
          }}
        >
          {item}
        </Link>
      ))}
      <Link to="/explore" style={{
        background: 'var(--text-primary)',
        color: 'white',
        padding: '14px 32px',
        borderRadius: '50px',
        fontWeight: '800',
        fontSize: '0.9rem',
        textDecoration: 'none',
        boxShadow: '0 10px 25px rgba(29, 53, 87, 0.2)',
        transition: '0.3s'
      }}>Plan Journey</Link>
    </nav>
  </header>
);

function App() {
  return (
    <Router>
      <div className="app-container" style={{ position: 'relative' }}>
        <InteractiveBackground />
        <Navbar />
        
        <main style={{ minHeight: '100vh' }}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/food" element={<FoodPage />} />
              <Route path="/place/:id" element={<PlaceDetailsPage />} />
            </Routes>
          </AnimatePresence>
        </main>

        <footer style={{
           padding: '120px 5% 60px',
           background: 'rgba(255,255,255,0.05)',
           borderTop: '1px solid rgba(0,0,0,0.05)',
           textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', marginBottom: '15px' }}>Mandya Connect</h2>
          <p style={{ maxWidth: '500px', margin: '0 auto 40px', opacity: 0.6 }}>
            Discover the heart of Karnataka. Nature, Heritage, and Culture woven into one immersive journey.
          </p>
          <div style={{ opacity: 0.4, fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
            &copy; 2026 Crafted with Passion for Travel.
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
