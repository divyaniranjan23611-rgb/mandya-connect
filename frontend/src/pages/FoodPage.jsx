import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, ChefHat, Clock, Star, Tag, ArrowLeft, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

import API_BASE_URL from '../config';

const API_URL = `${API_BASE_URL}/food`;


const FoodPage = () => {
  const [food, setFood] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    fetchFood();
  }, []);

  const fetchFood = async () => {
    try {
      const res = await axios.get(API_URL);
      setFood(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching food:', err);
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ 
        background: '#0a0f0d', // Deep dark green/black
        minHeight: '100vh',
        padding: '120px 5% 100px',
        color: '#e0e0e0'
      }}
    >
      {/* Premium Header Section */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', marginBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ marginBottom: '40px' }}
        >
          <Link to="/" style={{ 
            color: 'var(--lush-green)', 
            textDecoration: 'none', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px',
            fontWeight: '700',
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '2px'
          }}>
            <ArrowLeft size={18} /> Back to Heritage
          </Link>
        </motion.div>

        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ 
                fontSize: 'clamp(3rem, 8vw, 5rem)', 
                fontFamily: "'Playfair Display', serif", 
                marginBottom: '20px', 
                color: 'white',
                lineHeight: 1
              }}
            >
              The Taste of <span style={{ color: 'var(--lush-green)' }}>Gowda Nadu</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{ fontSize: '1.2rem', opacity: 0.7, maxWidth: '600px', lineHeight: 1.6 }}
            >
              From the golden fields to your plate—experience the authentic, soulful flavors of Mandya's culinary heritage.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ 
              background: 'rgba(255,255,255,0.05)', 
              padding: '20px 40px', 
              borderRadius: '30px', 
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              gap: '30px'
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--accent-gold)', fontWeight: '900', fontSize: '1.5rem' }}>100%</div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.5 }}>Authentic</div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--lush-green)', fontWeight: '900', fontSize: '1.5rem' }}>Handmade</div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.5 }}>Tradition</div>
            </div>
          </motion.div>
        </header>
      </div>

      {/* Food Grid */}
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
        gap: '40px'
      }}>
        <AnimatePresence>
          {loading ? (
             [...Array(6)].map((_, i) => (
                <div key={i} style={{ height: '500px', background: 'rgba(255,255,255,0.02)', borderRadius: '40px' }} />
             ))
          ) : food.map((item, idx) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '40px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                transition: '0.5s ease',
                cursor: 'pointer',
                position: 'relative',
                transform: hoveredIndex === idx ? 'translateY(-15px)' : 'translateY(0)',
                boxShadow: hoveredIndex === idx ? '0 30px 60px rgba(0,0,0,0.4)' : 'none'
              }}
            >
              <div style={{ height: '320px', overflow: 'hidden', position: 'relative' }}>
                <motion.img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    transform: hoveredIndex === idx ? 'scale(1.1)' : 'scale(1)',
                    transition: '0.8s cubic-bezier(0.2, 0, 0.2, 1)'
                  }}
                />
                <div style={{ 
                  position: 'absolute', top: '25px', right: '25px',
                  background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)',
                  padding: '10px', borderRadius: '50%', color: 'white'
                }}>
                  <Heart size={20} fill={hoveredIndex === idx ? 'var(--accent-orange)' : 'none'} color={hoveredIndex === idx ? 'var(--accent-orange)' : 'white'} />
                </div>
                
                {/* Badge Overlay */}
                <div style={{
                  position: 'absolute', bottom: '20px', left: '25px',
                  background: 'var(--lush-green)', color: 'white',
                  padding: '6px 15px', borderRadius: '50px', fontSize: '0.7rem',
                  fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px'
                }}>
                  Signature Dish
                </div>
              </div>

              <div style={{ padding: '35px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                  <h3 style={{ fontSize: '1.8rem', color: 'white', fontFamily: "'Playfair Display', serif" }}>{item.name}</h3>
                </div>
                
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '25px', minHeight: '80px' }}>
                  {item.description}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '25px',
                  borderTop: '1px solid rgba(255,255,255,0.05)'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.7rem', opacity: 0.4, textTransform: 'uppercase', marginBottom: '4px' }}>Estimated Price</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--accent-gold)' }}>{item.price}</span>
                  </div>
                  
                  <div style={{ 
                    background: 'rgba(255,255,255,0.05)', 
                    padding: '12px 25px', 
                    borderRadius: '100px',
                    fontSize: '0.9rem',
                    fontWeight: '700',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    Order Now <ChefHat size={18} color="var(--lush-green)" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {/* Nature Decor */}
      <div style={{ 
        position: 'fixed', bottom: '-5%', right: '-5%', width: '400px', height: '400px', 
        background: 'var(--lush-green)', filter: 'blur(150px)', opacity: 0.1, zIndex: -1 
      }} />
    </motion.div>
  );
};

export default FoodPage;
