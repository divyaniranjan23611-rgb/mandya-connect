import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { MapPin, Bus, Car, Globe, ArrowLeft, Clock, Info, CheckCircle, Navigation, Compass, Calendar, Pointer } from 'lucide-react';

import API_BASE_URL from '../config';

const API_URL = `${API_BASE_URL}/places`;


function PlaceDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.4], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.2]);

  useEffect(() => {
    fetchPlace();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchPlace = async () => {
    try {
      const res = await axios.get(`${API_URL}/${id}`);
      setPlace(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching place:', err);
      setLoading(false);
    }
  };

  if (loading) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Elevating the experience...</div>;
  if (!place) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Not Found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="place-details" 
      style={{ position: 'relative' }}
    >
      {/* Immersive Header Image Section */}
      <section style={{ height: '85vh', position: 'relative', overflow: 'hidden' }}>
        <motion.div 
           style={{
             scale,
             opacity,
             height: '100%', width: '100%',
             backgroundImage: `url('${place.imageUrl}')`,
             backgroundSize: 'cover',
             backgroundPosition: 'center'
           }}
        />
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(180deg, transparent 40%, rgba(29, 53, 87, 0.95) 100%)'
        }} />
        
        <div style={{
           position: 'absolute', bottom: '80px', left: '10%', right: '10%',
           color: 'white'
        }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
               <span style={{ fontSize: '1.2rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '8px', color: 'var(--accent-gold)' }}>
                  {place.category}
               </span>
               <h1 style={{ fontSize: '7rem', color: 'white', fontWeight: '900', marginTop: '20px', lineHeight: '0.9' }}>{place.name}</h1>
            </motion.div>
        </div>

        <button 
          onClick={() => navigate(-1)}
          style={{
            position: 'absolute', top: '40px', left: '40px',
            background: 'white', color: 'var(--text-primary)', border: 'none', padding: '15px 30px', borderRadius: '50px',
            display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '900', cursor: 'pointer', zIndex: 10,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
          }}
        >
          <ArrowLeft size={18} /> BACK
        </button>
      </section>

      {/* Main Experience Documentation */}
      <section style={{ padding: '150px 10% 200px', maxWidth: '1600px', margin: '0 auto' }}>
         <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '120px', alignItems: 'flex-start' }}>
            
            {/* Left Column: Narrative & Insights */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}>
                <div style={{ marginBottom: '100px' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--lush-green)', fontWeight: '800', marginBottom: '25px', letterSpacing: '3px', fontSize: '0.9rem' }}>
                     <Compass size={20} /> CURATED INSIGHTS
                   </div>
                   <p style={{ fontSize: '1.8rem', color: 'var(--text-primary)', lineHeight: '1.6', marginBottom: '40px' }}>
                      {place.description}
                   </p>
                </div>

                <div style={{
                   background: 'white', borderRadius: 'var(--radius-xxl)', padding: '80px',
                   boxShadow: 'var(--shadow-premium)', border: '1px solid rgba(0,0,0,0.02)'
                }}>
                    <h3 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                       <Calendar color="var(--lush-green)" size={32} /> Travel Curator
                    </h3>
                    <div style={{ display: 'grid', gap: '50px' }}>
                        <div>
                            <p style={{ fontSize: '0.8rem', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--lush-green)', marginBottom: '10px' }}>Peak Timing</p>
                            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>{place.travelGuide.bestTime}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: '0.8rem', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--lush-green)', marginBottom: '10px' }}>Arrival Matrix</p>
                            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>{place.travelGuide.howToVisit}</p>
                        </div>
                        <div style={{ background: 'var(--bg-clean)', padding: '30px', borderRadius: '30px', border: '1px solid var(--light-green)' }}>
                            <p style={{ fontSize: '0.9rem', fontWeight: '900', color: 'var(--lush-green)', marginBottom: '10px' }}>CURATOR TIP</p>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', opacity: 0.8 }}>{place.travelGuide.tips}</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Right Column: Execution & Logistics */}
            <div style={{ position: 'sticky', top: '150px' }}>
                <div style={{ marginBottom: '60px' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                      <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', fontWeight: '900' }}>Logistics</h3>
                      <span style={{ fontSize: '0.8rem', opacity: 0.4, fontWeight: '700' }}>REAL-TIME ESTIMATES</span>
                   </div>
                   <div style={{ display: 'grid', gap: '15px' }}>
                      {Object.entries(place.travelOptions).map(([mode, price], i) => (
                        <motion.div 
                          key={mode}
                          whileHover={{ scale: 1.02, x: 10 }}
                          style={{ 
                             background: mode === 'bus' ? 'var(--lush-green)' : 'white',
                             color: mode === 'bus' ? 'white' : 'var(--text-primary)',
                             padding: '25px 30px', borderRadius: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                             boxShadow: 'var(--shadow-premium)', border: '1px solid rgba(0,0,0,0.03)',
                             cursor: 'pointer'
                          }}>
                           <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                              {mode === 'bus' ? <Bus size={20} /> : mode === 'auto' ? <Navigation size={20} /> : <Car size={20} />}
                              <span style={{ fontWeight: '800', textTransform: 'uppercase', fontSize: '0.8rem' }}>{mode}</span>
                           </div>
                           <span style={{ fontSize: '1.2rem', fontWeight: '900' }}>{price}</span>
                        </motion.div>
                      ))}
                   </div>
                </div>

                <div style={{ marginBottom: '60px' }}>
                   <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '30px', fontWeight: '900' }}>The Recommended Path</h3>
                   <div style={{ position: 'relative', paddingLeft: '45px' }}>
                      <div style={{ position: 'absolute', left: '16px', top: '10px', bottom: '10px', width: '3px', background: 'var(--light-green)', opacity: 0.3 }} />
                      
                      {place.itinerary.map((step, i) => (
                        <div key={i} style={{ position: 'relative', marginBottom: '40px' }}>
                           <div style={{ 
                             position: 'absolute', left: '-42px', top: '2px',
                             width: '26px', height: '26px', borderRadius: '50%', background: 'white',
                             border: '3px solid var(--lush-green)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                             zIndex: 2, boxShadow: '0 5px 15px rgba(45, 106, 79, 0.2)'
                           }}>
                              {i === 0 ? <Pointer size={12} color="var(--lush-green)" /> : 
                               i === place.itinerary.length - 1 ? <CheckCircle size={12} color="var(--lush-green)" /> : 
                               <Navigation size={12} color="var(--lush-green)" />}
                           </div>
                           <div>
                              <p style={{ fontSize: '0.75rem', fontWeight: '900', color: 'var(--lush-green)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                 {i === 0 ? 'Commence' : i === place.itinerary.length - 1 ? 'Conclude' : `Phase 0${i+1}`}
                              </p>
                              <p style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--text-primary)', lineHeight: 1.3 }}>{step}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <motion.button 
                   whileHover={{ scale: 1.05, boxShadow: '0 25px 70px rgba(0,0,0,0.3)' }}
                   whileTap={{ scale: 0.95 }}
                   onClick={() => window.open(place.mapLink, '_blank')}
                   style={{
                     width: '100%', background: 'linear-gradient(135deg, var(--text-primary), #000)', color: 'white', padding: '30px',
                     borderRadius: '40px', fontSize: '1.2rem', fontWeight: '800', border: 'none', cursor: 'pointer',
                     display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px'
                   }}
                >
                   <Navigation size={22} color="var(--accent-gold)" /> START NAVIGATION
                </motion.button>
            </div>
         </div>
      </section>
    </motion.div>
  );
}

export default PlaceDetailsPage;
