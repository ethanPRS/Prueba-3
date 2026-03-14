'use client';

import { motion } from 'framer-motion';
import { MapPin, CheckCircle } from 'lucide-react';

const zones = [
  { name: 'Monterrey', icon: '🏙️', desc: 'Zona centro y norte' },
  { name: 'San Pedro Garza García', icon: '🏢', desc: 'Zona corporativa' },
  { name: 'Santa Catarina', icon: '🏭', desc: 'Corredor industrial' },
  { name: 'Apodaca', icon: '✈️', desc: 'Zona aeropuerto y parques industriales' },
  { name: 'Guadalupe', icon: '🌆', desc: 'Zona este metropolitana' },
  { name: 'General Escobedo', icon: '🏗️', desc: 'Parques industriales del norte' },
  { name: 'García', icon: '🌄', desc: 'Corredor industrial poniente' },
  { name: 'San Nicolás de los Garza', icon: '🏫', desc: 'Zona universidad y tecnológico' },
];

export default function ServiceArea() {
  return (
    <section
      id="area"
      className="section-padding"
      style={{ background: 'var(--bg-dark)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-100px',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(204,0,204,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--spacing-8)',
            alignItems: 'center',
          }}
        >
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              style={{
                color: 'var(--color-cyan)',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: 'var(--spacing-2)',
              }}
            >
              Área de cobertura
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: 'var(--spacing-3)',
              }}
            >
              Cobertura en todo el{' '}
              <span className="text-gradient-gold">Área Metropolitana</span>
              <br />de Monterrey
            </h2>
            <p
              style={{
                color: 'rgba(255,255,255,0.65)',
                fontSize: '1.0625rem',
                lineHeight: 1.7,
                marginBottom: 'var(--spacing-5)',
              }}
            >
              Operamos en los principales municipios y parques industriales del Área Metropolitana de Monterrey, garantizando alcance y puntualidad en toda la región.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: 'var(--spacing-2)' }}>
              <CheckCircle size={18} color="var(--color-cyan)" />
              <span>Rutas personalizadas según ubicación de tu empresa</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: 'var(--spacing-2)' }}>
              <CheckCircle size={18} color="var(--color-cyan)" />
              <span>Cobertura en los principales parques industriales</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.7)' }}>
              <CheckCircle size={18} color="var(--color-cyan)" />
              <span>Zona de confort: 45 min máximo de traslado</span>
            </div>
          </motion.div>

          {/* Right – Zone grid */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--spacing-2)',
              }}
            >
              {zones.map((zone, i) => (
                <motion.div
                  key={zone.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--spacing-2) var(--spacing-2)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    transition: 'background 0.2s ease, border-color 0.2s ease',
                    cursor: 'default',
                  }}
                  whileHover={{
                    backgroundColor: 'rgba(26,0,255,0.15)',
                    borderColor: 'rgba(26,0,255,0.3)',
                  }}
                >
                  <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{zone.icon}</span>
                  <div>
                    <div style={{ color: '#FFFFFF', fontWeight: 600, fontSize: '0.875rem' }}>{zone.name}</div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>{zone.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map placeholder */}
            <div
              style={{
                marginTop: 'var(--spacing-3)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.1)',
                height: '160px',
                background: 'linear-gradient(135deg, rgba(26,0,255,0.2) 0%, rgba(204,0,204,0.2) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                color: 'rgba(255,255,255,0.6)',
                fontSize: '0.9rem',
              }}
            >
              <MapPin size={20} color="var(--color-cyan)" />
              Área Metropolitana de Monterrey, N.L.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
