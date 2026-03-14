'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Users, Truck } from 'lucide-react';

const pillars = [
  { icon: ShieldCheck, label: 'Seguridad certificada', color: 'var(--color-blue)' },
  { icon: Clock, label: 'Puntualidad garantizada', color: 'var(--color-magenta)' },
  { icon: Users, label: 'Conductores profesionales', color: 'var(--color-cyan)' },
  { icon: Truck, label: 'Flotilla moderna', color: 'var(--color-gold)' },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="nosotros" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--spacing-8)',
            alignItems: 'center',
          }}
        >
          {/* Left – Text */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.div variants={fadeInUp}>
              <span
                style={{
                  color: 'var(--color-blue)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: 'var(--spacing-2)',
                }}
              >
                Quiénes somos
              </span>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  marginBottom: 'var(--spacing-3)',
                  letterSpacing: '-0.02em',
                }}
              >
                Tu aliado de{' '}
                <span className="text-gradient-blue">confianza</span>
                <br />en movilidad empresarial
              </h2>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.0625rem',
                lineHeight: 1.75,
                marginBottom: 'var(--spacing-4)',
              }}
            >
              SALVI Transporte de Personal es una empresa especializada en traslados corporativos en el Área Metropolitana de Monterrey. Contamos con años de experiencia garantizando que tus empleados lleguen a tiempo, seguros y cómodos a su destino.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.0625rem',
                lineHeight: 1.75,
                marginBottom: 'var(--spacing-5)',
              }}
            >
              Entendemos que el tiempo de tu equipo es valioso. Por eso, diseñamos rutas inteligentes y brindamos un servicio que reduce el estrés del traslado y mejora la productividad de tus colaboradores desde el primer viaje.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--spacing-2)',
              }}
            >
              {pillars.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-1)',
                    padding: 'var(--spacing-2)',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(0,0,0,0.05)',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: `${color}18`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} color={color} />
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right – Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative' }}
          >
            <div
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, var(--color-blue) 0%, var(--color-magenta) 100%)',
                aspectRatio: '4/3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--spacing-6)',
                position: 'relative',
              }}
            >
              <div style={{ textAlign: 'center', color: '#FFFFFF' }}>
                <div style={{ fontSize: '5rem', marginBottom: '16px' }}>🚐</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>Contigo a todas partes</div>
                <div style={{ fontSize: '1rem', opacity: 0.8, marginTop: '8px' }}>Flotilla moderna · Operación 24/7</div>
              </div>
              {/* Decorative circles */}
              <div style={{ position: 'absolute', top: '20px', right: '20px', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.2)' }} />
              <div style={{ position: 'absolute', bottom: '30px', left: '20px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,215,0,0.3)' }} />
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                right: '24px',
                background: '#FFFFFF',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--spacing-2) var(--spacing-3)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-blue), var(--color-magenta))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={22} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>100%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Rutas verificadas</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
