import React from 'react';
import { motion } from 'framer-motion';
import { Bus, Car, Zap, Map } from 'lucide-react';

function TransportPage() {
  const transportData = [
    {
      mode: 'Auto Rickshaw',
      icon: <Zap size={40} color="var(--deep-green)" />,
      price: '₹30 base + ₹15/km',
      notes: 'Best for short distances and city travel.',
      color: 'var(--soft-green)'
    },
    {
      mode: 'Local Bus (KSRTC)',
      icon: <Bus size={40} color="var(--mid-green)" />,
      price: '₹20 - ₹150',
      notes: 'Connected to all major towns and villages.',
      color: 'var(--sky-blue)'
    },
    {
      mode: 'Taxi / Cab',
      icon: <Car size={40} color="var(--earthy)" />,
      price: '₹12 - ₹18/km',
      notes: 'Comfortable for long trips and full-day sightseeing.',
      color: 'rgba(123, 94, 67, 0.1)'
    }
  ];

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Transport Services</h1>
        <p style={{ color: '#666' }}>Navigating Mandya is easy with our standardized transport rates.</p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px'
      }}>
        {transportData.map((t, idx) => (
          <motion.div
            key={t.mode}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            style={{
                background: t.color,
                padding: '40px',
                borderRadius: 'var(--radius)',
                textAlign: 'center',
                boxShadow: 'var(--shadow)'
            }}
          >
            <div style={{ marginBottom: '20px' }}>{t.icon}</div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>{t.mode}</h3>
            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--deep-green)', marginBottom: '15px' }}>{t.price}</p>
            <p style={{ color: '#555', fontSize: '0.95rem' }}>{t.notes}</p>
          </motion.div>
        ))}
      </div>

      <div style={{
        marginTop: '60px',
        background: 'white',
        padding: '40px',
        borderRadius: 'var(--radius)',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '40px',
        alignItems: 'center'
      }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
            <h3 style={{ marginBottom: '15px' }}>Traveler Tips</h3>
            <ul style={{ paddingLeft: '20px', color: '#555' }}>
                <li style={{ marginBottom: '10px' }}>Negotiate auto fares before the journey if the meter is not used.</li>
                <li style={{ marginBottom: '10px' }}>KSRTC buses are the most economical option for inter-city travel.</li>
                <li style={{ marginBottom: '10px' }}>Book taxis in advance for full-day sightseeing of Shivanasamudra.</li>
            </ul>
        </div>
        <div style={{ flex: '1', minWidth: '300px', textAlign: 'center' }}>
            <Map size={100} color="var(--soft-green)" style={{ opacity: 0.5 }} />
            <p style={{ marginTop: '20px', fontWeight: '600' }}>Mandya is well-connected to Bangalore and Mysore by both Rail and Road.</p>
        </div>
      </div>
    </div>
  );
}

export default TransportPage;
