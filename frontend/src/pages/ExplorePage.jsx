import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, ArrowRight, Filter, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import API_BASE_URL from '../config';

const API_URL = `${API_BASE_URL}/places`;


function ExplorePage() {
  const [places, setPlaces] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlaces();
    window.scrollTo(0, 0);
  }, []);

  const fetchPlaces = async () => {
    try {
      const res = await axios.get(API_URL);
      setPlaces(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching places:', err);
      setLoading(false);
    }
  };

  const filteredPlaces = places.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || place.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="explore-page" 
      style={{ padding: '200px 5% 100px', background: 'transparent' }}
    >
      {/* Dynamic Filter Section */}
      <header style={{ marginBottom: '100px', textAlign: 'center' }}>
        <motion.h4 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           style={{ color: 'var(--lush-green)', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '15px' }}>
           Discovery Mode
        </motion.h4>
        <h1 style={{ fontSize: '5rem', color: 'var(--text-primary)', marginBottom: '40px' }}>Curated Journeys</h1>
        
        {/* Professional Search & Filter - Large Pill */}
        <div style={{
           maxWidth: '900px', margin: '0 auto', display: 'flex', gap: '15px', padding: '15px',
           background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(10px)', borderRadius: '100px',
           boxShadow: 'var(--shadow-premium)', border: '1px solid rgba(255,255,255,0.4)',
           flexWrap: 'wrap', justifyContent: 'center'
        }}>
           <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
             <Search style={{ position: 'absolute', left: '25px', top: '50%', transform: 'translateY(-50%)' }} color="var(--lush-green)" size={20} />
             <input 
               type="text" 
               placeholder="Where would you like to go?"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               style={{
                 width: '100%', padding: '18px 25px 18px 65px', borderRadius: '100px', border: 'none',
                 fontSize: '1.1rem', background: 'transparent', outline: 'none', fontWeight: '500'
               }}
             />
           </div>
           
           <div style={{ display: 'flex', gap: '10px' }}>
             {['All', 'Nature', 'Temple', 'Historical'].map(cat => (
               <button
                 key={cat}
                 onClick={() => setActiveFilter(cat)}
                 style={{
                   padding: '12px 30px', borderRadius: '50px', border: 'none',
                   background: activeFilter === cat ? 'var(--lush-green)' : 'transparent',
                   color: activeFilter === cat ? 'white' : 'var(--text-primary)',
                   fontWeight: '800', cursor: 'pointer', fontSize: '0.9rem',
                   transition: '0.3s'
                 }}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>
      </header>

      {/* Professional Grid - Masonry Refined */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
        gap: '60px'
      }}>
        {loading ? (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', opacity: 0.5 }}>Preparing local gems...</p>
        ) : filteredPlaces.map((place, idx) => (
          <motion.div
            key={place._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -15 }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            style={{
              position: 'relative',
              cursor: 'pointer',
              borderRadius: 'var(--radius-xxl)',
              background: 'white',
              boxShadow: 'var(--shadow-premium)',
              padding: '20px',
              border: '1px solid rgba(0,0,0,0.02)'
            }}
          >
            <Link to={`/place/${place._id}`} style={{ textDecoration: 'none' }}>
              <div style={{ height: idx % 3 === 0 ? '500px' : '380px', borderRadius: '30px', overflow: 'hidden', position: 'relative' }}>
                <img 
                   src={place.imageUrl} 
                   style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                   position: 'absolute', top: '20px', right: '20px', 
                   background: 'rgba(255,255,255,0.9)', padding: '8px 20px', borderRadius: '50px',
                   fontWeight: '800', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--lush-green)'
                }}>
                   {place.category}
                </div>
              </div>

              <div style={{ padding: '30px 10px 10px' }}>
                 <h3 style={{ fontSize: '2.4rem', color: 'var(--text-primary)', marginBottom: '10px' }}>{place.name}</h3>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: '500' }}>
                    <MapPin size={18} color="var(--lush-green)" /> {place.distance}
                 </div>
                 
                 <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--lush-green)', fontWeight: '800' }}>
                       View Details <ChevronRight size={20} />
                    </div>
                    <div style={{ opacity: 0.3, fontWeight: '800' }}>#{idx+1}</div>
                 </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default ExplorePage;
