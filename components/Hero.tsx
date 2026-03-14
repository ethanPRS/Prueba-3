'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import HeroCanvas from './HeroCanvas';

export default function Hero() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" style={{ height: '300vh', position: 'relative' }}>
      <HeroCanvas />

      {/* Hero Content */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ maxWidth: '700px' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(26, 0, 255, 0.2)',
                border: '1px solid rgba(26, 0, 255, 0.4)',
                borderRadius: '100px',
                padding: '6px 16px',
                marginBottom: 'var(--spacing-3)',
              }}
            >
              <div style={{ width: '6px', height: '6px', background: 'var(--color-cyan)', borderRadius: '50%' }} />
              <span style={{ color: 'var(--color-cyan)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Monterrey · Nuevo León
              </span>
            </motion.div>

            {/* Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                color: '#FFFFFF',
                marginBottom: 'var(--spacing-3)',
                letterSpacing: '-0.02em',
              }}
            >
              Transporte seguro y{' '}
              <span className="text-gradient-gold">puntual</span>
              <br />para el personal de<br />
              <span style={{ color: 'var(--color-cyan)' }}>tu empresa</span>
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.7,
                marginBottom: 'var(--spacing-5)',
                maxWidth: '550px',
              }}
            >
              Flotilla de vans modernas, rutas optimizadas y servicio confiable para empresas en el Área Metropolitana de Monterrey.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleScroll('#contacto')}
                className="btn-primary"
                style={{ fontSize: '1.0625rem', padding: '16px 32px' }}
              >
                <span>Solicitar Cotización</span>
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => handleScroll('#servicios')}
                className="btn-secondary"
                style={{ fontSize: '1.0625rem', padding: '16px 32px' }}
              >
                Conocer Servicios
                <MessageCircle size={18} />
              </button>
            </div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              style={{
                display: 'flex',
                gap: 'var(--spacing-4)',
                marginTop: 'var(--spacing-5)',
                flexWrap: 'wrap',
              }}
            >
              {[
                { value: '50+', label: 'Empresas' },
                { value: '100+', label: 'Rutas activas' },
                { value: '5+ años', label: 'De experiencia' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div style={{ color: 'var(--color-gold)', fontWeight: 800, fontSize: '1.5rem' }}>{stat.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', letterSpacing: '0.05em' }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        <span>Desliza</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
