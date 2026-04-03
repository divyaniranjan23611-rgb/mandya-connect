import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { Calendar, MapPin, Tag, AlertCircle, Loader2, Sparkles } from 'lucide-react';

import API_BASE_URL from '../config';

const LiveEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/events`);

                setEvents(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching events:", err);
                setError("Unable to load the latest events. Please try again later.");
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '100px 5%', textAlign: 'center' }}>
                <Loader2 className="animate-spin" size={48} color="var(--lush-green)" style={{ margin: '0 auto' }} />
                <p style={{ marginTop: '20px', color: 'var(--text-secondary)', fontWeight: '500' }}>Gathering the latest festivities...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: '80px 5%', textAlign: 'center', background: 'rgba(231, 111, 81, 0.05)', borderRadius: '30px', margin: '40px 5%' }}>
                <AlertCircle size={40} color="var(--accent-orange)" style={{ margin: '0 auto 20px' }} />
                <p style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{error}</p>
            </div>
        );
    }

    return (
        <section id="live-events" style={{ padding: '120px 5% 150px', background: 'linear-gradient(180deg, #F8FAF5 0%, #FFFFFF 100%)' }}>
            <header style={{ marginBottom: '60px', textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '10px', 
                        background: 'var(--light-green)', 
                        padding: '8px 20px', 
                        borderRadius: '100px',
                        color: 'var(--lush-green)',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        marginBottom: '20px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}
                >
                    <Sparkles size={16} /> ⚡ Live Now & Coming Soon
                </motion.div>
                <h2 style={{ fontSize: '3.5rem', color: 'var(--text-primary)', marginBottom: '15px' }}>Live Events & <span style={{ color: 'var(--mid-green)' }}>Jathres</span></h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                    Don't miss out on the vibrant culture. See what's happening around Mandya today.
                </p>
            </header>

            {events.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '40px', boxShadow: 'var(--shadow-premium)' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Stay tuned! New events will be announced shortly.</p>
                </div>
            ) : (
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                        gap: '35px',
                        maxWidth: '1400px',
                        margin: '0 auto'
                    }}
                >
                    {events.map((event) => (
                        <motion.div
                            key={event._id}
                            variants={cardVariants}
                            whileHover={{ y: -12 }}
                            style={{
                                background: 'white',
                                borderRadius: '32px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.04)',
                                border: '1px solid #f0f0f0',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            {/* Image Container */}
                            <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                                <img 
                                    src={event.imageUrl} 
                                    alt={event.name}
                                    loading="lazy"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div style={{ 
                                    position: 'absolute', 
                                    top: '20px', 
                                    left: '20px',
                                    padding: '8px 16px',
                                    borderRadius: '12px',
                                    fontSize: '0.85rem',
                                    fontWeight: '800',
                                    textTransform: 'uppercase',
                                    backdropFilter: 'blur(12px)',
                                    background: event.isUpcoming ? 'var(--accent-gold)' : 'rgba(46, 204, 113, 0.9)',
                                    color: 'white',
                                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}>
                                    {!event.isUpcoming && <span style={{ width: '8px', height: '8px', background: 'white', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 10px white' }} className="pulse-animation"></span>}
                                    {event.isUpcoming ? 'Upcoming' : 'Live Now'}
                                </div>
                            </div>

                            {/* Content */}
                            <div style={{ padding: '25px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--mid-green)', fontWeight: '700', fontSize: '0.85rem', marginBottom: '10px' }}>
                                    <Tag size={14} />
                                    {event.category}
                                </div>
                                <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '12px', lineHeight: '1.3' }}>{event.name}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '25px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {event.description}
                                </p>

                                <div style={{ marginTop: 'auto', borderTop: '1px solid #f5f5f5', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-primary)', fontWeight: '600', fontSize: '0.95rem' }}>
                                        <Calendar size={18} color="var(--lush-green)" />
                                        {event.date}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.95rem' }}>
                                        <MapPin size={18} color="var(--lush-green)" />
                                        {event.location}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )}

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes pulse {
                    0% { transform: scale(0.95); opacity: 0.8; }
                    50% { transform: scale(1.1); opacity: 1; }
                    100% { transform: scale(0.95); opacity: 0.8; }
                }
                .pulse-animation {
                    animation: pulse 1.5s infinite ease-in-out;
                }
            `}} />
        </section>
    );
};

export default LiveEvents;
