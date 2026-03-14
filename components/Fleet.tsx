'use client';

import { motion } from 'framer-motion';
import { Users, Wind, Wrench, ShieldCheck } from 'lucide-react';

const vans = [
  {
    name: 'Nissan Urvan NV350',
    tagline: 'La van ejecutiva de SALVI',
    capacity: '12 pasajeros',
    features: [
      { icon: Users, text: '12 asientos cómodos' },
      { icon: Wind, text: 'Aire acondicionado' },
      { icon: Wrench, text: 'Mantenimiento preventivo' },
      { icon: ShieldCheck, text: 'GPS + seguro vigente' },
    ],
    badge: 'FLOTA PRINCIPAL',
    accentColor: 'var(--color-blue)',
  },
  {
    name: 'Nissan Urvan Premium',
    tagline: 'Confort ejecutivo superior',
    capacity: '10 pasajeros',
    features: [
      { icon: Users, text: '10 asientos premium' },
      { icon: Wind, text: 'A/C zona dual' },
      { icon: Wrench, text: 'Servicio cada 5,000 km' },
      { icon: ShieldCheck, text: 'Monitoreo en tiempo real' },
    ],
    badge: 'PREMIUM',
    accentColor: 'var(--color-magenta)',
  },
  {
    name: 'Flotilla Compartida',
    tagline: 'Rutas multi-empresa optimizadas',
    capacity: 'Hasta 15 pasajeros',
    features: [
      { icon: Users, text: 'Múltiples puntos de abordaje' },
      { icon: Wind, text: 'Climatización total' },
      { icon: Wrench, text: 'Unidades certificadas' },
      { icon: ShieldCheck, text: 'Conductor capacitado' },
    ],
    badge: 'MÁS ECONÓMICO',
    accentColor: 'var(--color-cyan)',
  },
];

export default function Fleet() {
  return (
    <section
      id="flotilla"
      className="section-padding"
      style={{
        background: 'var(--bg-dark)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: '-200px',
          right: '-200px',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,0,255,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'var(--spacing-8)' }}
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
            Nuestra flotilla
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            Vans modernas para{' '}
            <span className="text-gradient-gold">tu empresa</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--spacing-3)',
          }}
        >
          {vans.map((van, i) => (
            <motion.article
              key={van.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="card-hover"
              style={{
                background: 'rgba(255,255,255,0.04)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: 'var(--spacing-5)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top accent glow */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: `linear-gradient(90deg, ${van.accentColor}, transparent)`,
                }}
              />

              {/* Badge */}
              <div
                style={{
                  display: 'inline-block',
                  background: `${van.accentColor}22`,
                  border: `1px solid ${van.accentColor}44`,
                  borderRadius: '100px',
                  padding: '4px 12px',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: van.accentColor,
                  letterSpacing: '0.1em',
                  marginBottom: 'var(--spacing-3)',
                }}
              >
                {van.badge}
              </div>

              {/* Van Visual */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${van.accentColor}22, ${van.accentColor}08)`,
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--spacing-4)',
                  textAlign: 'center',
                  fontSize: '4rem',
                  marginBottom: 'var(--spacing-3)',
                  border: `1px solid ${van.accentColor}22`,
                }}
              >
                🚐
              </div>

              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  marginBottom: '4px',
                }}
              >
                {van.name}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', marginBottom: 'var(--spacing-1)' }}>
                {van.tagline}
              </p>
              <p
                style={{
                  color: van.accentColor,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  marginBottom: 'var(--spacing-3)',
                }}
              >
                Capacidad: {van.capacity}
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {van.features.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.875rem',
                    }}
                  >
                    <Icon size={15} color={van.accentColor} />
                    {text}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
