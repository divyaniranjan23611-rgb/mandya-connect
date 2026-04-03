import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Star, Utensils, Heart } from 'lucide-react';
import LiveEvents from '../components/LiveEvents';

const HomePage = () => {
  const featured = [
     { name: "Brindavan Gardens", category: "Nature", img: "/assets/brindavan_gardens_1774717691633.png" },
     { name: "KRS Dam", category: "Architectural", img: "/assets/krs_dam_1774717716090.png" },
     { name: "Melukote Temple", category: "Spiritual", img: "/assets/melukote_temple_view_1774717881807.png" }
  ];

  const foodItems = [
     { name: "Ragi Mudde with Bassaru", price: "₹60", img: "/assets/food_ragi_mudde.png" },
     { name: "Authentic Maddur Vada", price: "₹15", img: "/assets/food_maddur_vada.png" },
     { name: "Mysore Pak (Ghee)", price: "₹450", img: "/assets/food_mysore_pak.png" },
     { name: "Benne Dosa", price: "₹50", img: "/assets/food_benne_dosa.png" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="home-page"
    >
      {/* Premium Hero - Split Layout */}
      <section style={{
        height: '90vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '0 8%',
        overflow: 'hidden',
        gap: '5%'
      }}>
        {/* Left Content */}
        <div style={{ flex: 1, zIndex: 10 }}>
          <motion.h4
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             style={{ 
                color: 'var(--lush-green)', 
                textTransform: 'uppercase', 
                letterSpacing: '5px', 
                fontWeight: '800',
                fontSize: '1rem',
                marginBottom: '25px'
             }}>
             Karnataka's Sacred Heart
          </motion.h4>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="display-large"
            style={{ color: 'var(--text-primary)', marginBottom: '35px', lineHeight: 1.1 }}>
            Mandya <span style={{ color: 'var(--lush-green)' }}>Connect</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '50px', fontWeight: '400', lineHeight: 1.6 }}>
            Journey through lush landscapes, ancient stone temples, and the thundering falls of Mandya.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.6 }}
            style={{ display: 'flex', gap: '20px' }}>
            <Link to="/explore" style={{
              background: 'var(--lush-green)',
              color: 'white',
              padding: '22px 50px',
              borderRadius: '100px',
              fontSize: '1.1rem',
              fontWeight: '800',
              textDecoration: 'none',
              boxShadow: '0 20px 40px rgba(45, 106, 79, 0.25)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              Discover Now <ArrowRight size={22} />
            </Link>
          </motion.div>
        </div>

        {/* Right Visual - Sophisticated Card */}
        <div style={{ flex: 1, position: 'relative', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div
             initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
             animate={{ opacity: 1, scale: 1, rotate: 0 }}
             transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
             style={{
               width: '100%', height: '70vh',
               borderRadius: '40px',
               overflow: 'hidden',
               boxShadow: '30px 40px 100px rgba(0,0,0,0.1)',
               position: 'relative'
             }}
          >
            <img 
              src="/assets/brindavan_gardens_1774717691633.png"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute', bottom: '40px', left: '40px',
              background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(20px)',
              padding: '20px 30px', borderRadius: '25px', color: 'white',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <p style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', fontWeight: '700', margin: 0 }}>Featured Spot</p>
              <h3 style={{ fontSize: '1.8rem', margin: '5px 0 0' }}>Brindavan Gardens</h3>
            </div>
          </motion.div>
          
          {/* Subtle Accent Floaties */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: 'absolute', top: '15%', right: '-10%', width: '150px', height: '150px', background: 'var(--accent-gold)', borderRadius: '50%', opacity: 0.1, filter: 'blur(40px)' }} />
        </div>
      </section>

      {/* Lush Landscapes - Grid Refined */}
      <section style={{ padding: '150px 5% 100px' }}>
        <header style={{ marginBottom: '80px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h2 style={{ fontSize: '3.5rem', color: 'var(--text-primary)', marginBottom: '10px' }}>Treasured Spots</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Handpicked destinations that define Mandya's beauty.</p>
          </div>
          <Link to="/explore" style={{ color: 'var(--lush-green)', fontWeight: '800', fontSize: '1.1rem', textDecoration: 'none', borderBottom: '2px solid' }}>Browse All</Link>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '40px' }}>
          {featured.map((item, i) => (
             <motion.div
               key={i}
               whileHover={{ y: -20 }}
               style={{
                borderRadius: 'var(--radius-xxl)',
                background: 'white',
                padding: '15px',
                boxShadow: 'var(--shadow-premium)',
                cursor: 'pointer'
             }}>
                <div style={{ height: '400px', borderRadius: '30px', overflow: 'hidden', marginBottom: '25px' }}>
                   <img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '0 15px 15px' }}>
                   <span style={{ color: 'var(--accent-orange)', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>{item.category}</span>
                   <h3 style={{ fontSize: '2rem', marginTop: '5px', color: 'var(--text-primary)' }}>{item.name}</h3>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', alignItems: 'center' }}>
                      <span style={{ opacity: 0.5, fontSize: '0.9rem', fontWeight: '500' }}>Karnataka's Gem</span>
                      <motion.div whileHover={{ scale: 1.2 }}><Heart size={20} color="var(--accent-orange)" /></motion.div>
                   </div>
                </div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Culinary Journey - Horizontal */}
      <section style={{ padding: '100px 5%', background: 'var(--lush-green)', borderTopLeftRadius: '100px', borderTopRightRadius: '100px', marginTop: '100px', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px', color: 'white' }}>
           <h2 style={{ fontSize: '3.5rem', color: 'white', marginBottom: '10px' }}>The Taste of Earth</h2>
           <p style={{ opacity: 0.8, fontSize: '1.2rem' }}>Experience authentic flavors passed down through generations.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '50px', maxWidth: '1200px', margin: '0 auto' }}>
           {foodItems.map((food, i) => (
             <div key={i} style={{ 
               display: 'flex', gap: '30px', alignItems: 'center', background: 'rgba(255,255,255,0.1)', 
               padding: '25px', borderRadius: '40px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)'
             }}>
                <img src={food.img} style={{ width: '150px', height: '150px', borderRadius: '30px', objectFit: 'cover' }} />
                <div style={{ color: 'white' }}>
                   <h4 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{food.name}</h4>
                   <p style={{ opacity: 0.7, marginBottom: '15px' }}>Local delicacy harvested from nature.</p>
                   <span style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--accent-gold)' }}>{food.price}</span>
                </div>
             </div>
           ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px' }}>
           <Link to="/food" style={{
              background: 'white',
              color: 'var(--lush-green)',
              padding: '18px 45px',
              borderRadius: '100px',
              fontSize: '1rem',
              fontWeight: '800',
              textDecoration: 'none',
              boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px'
           }}>
              Explore Full Menu <ArrowRight size={20} />
           </Link>
        </div>
      </section>
      <LiveEvents />
    </motion.div>
  );
};

export default HomePage;
