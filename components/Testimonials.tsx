'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Llevamos más de 2 años trabajando con SALVI y la puntualidad de su servicio ha mejorado notablemente la asistencia de nuestro personal. Cero retrasos, cero preocupaciones.',
    name: 'Carlos Mendoza',
    role: 'Director de Recursos Humanos',
    company: 'Manufactura del Norte S.A.',
    avatar: 'CM',
    color: 'var(--color-blue)',
  },
  {
    quote:
      'Nos preocupaba la logística de traslado para nuestros tres turnos. SALVI resolvió todo en menos de una semana. Sus conductores son profesionales y la comunicación es excelente.',
    name: 'Ana Rodríguez',
    role: 'Gerente de Operaciones',
    company: 'Logística Industrial Regia',
    avatar: 'AR',
    color: 'var(--color-magenta)',
  },
  {
    quote:
      'La tranquilidad de saber que nuestros empleados llegan seguros y a tiempo no tiene precio. SALVI es más que un proveedor, es un aliado estratégico para nuestra empresa.',
    name: 'Roberto Garza',
    role: 'CEO',
    company: 'Tecno Parque Industrial',
    avatar: 'RG',
    color: 'var(--color-cyan)',
  },
];

export default function Testimonials() {
  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'var(--spacing-8)' }}
        >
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
            Lo que dicen nuestros clientes
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            La confianza de{' '}
            <span className="text-gradient-blue">nuestros socios</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--spacing-3)',
          }}
        >
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="card-hover"
              style={{
                background: '#FFFFFF',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-5)',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: 'var(--shadow-card)',
                position: 'relative',
              }}
            >
              <Quote
                size={32}
                color={t.color}
                style={{ opacity: 0.3, marginBottom: 'var(--spacing-2)' }}
              />
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9375rem',
                  lineHeight: 1.7,
                  marginBottom: 'var(--spacing-4)',
                  fontStyle: 'italic',
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    flexShrink: 0,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {t.role}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: t.color, fontWeight: 600 }}>
                    {t.company}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
