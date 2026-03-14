'use client';

import { motion } from 'framer-motion';
import { Calendar, RotateCcw, Clock, MapPin } from 'lucide-react';

const services = [
  {
    icon: Clock,
    title: 'Transporte diario de empleados',
    description:
      'Servicio continuo para llevar y traer a tu equipo día a día, garantizando puntualidad y rutas eficientes en toda el área metropolitana.',
    color: 'var(--color-blue)',
    bg: 'rgba(26,0,255,0.06)',
    border: 'rgba(26,0,255,0.15)',
  },
  {
    icon: Calendar,
    title: 'Transporte empresarial programado',
    description:
      'Planificación de itinerarios personalizados para empresas con horarios específicos, adaptándonos a sus necesidades operativas.',
    color: 'var(--color-magenta)',
    bg: 'rgba(204,0,204,0.06)',
    border: 'rgba(204,0,204,0.15)',
  },
  {
    icon: RotateCcw,
    title: 'Transporte por turnos laborales',
    description:
      'Cobertura de todos los turnos laborales: matutino, vespertino y nocturno. Garantizamos que tu equipo llegue seguro sin importar el horario.',
    color: 'var(--color-cyan)',
    bg: 'rgba(0,191,255,0.06)',
    border: 'rgba(0,191,255,0.15)',
  },
  {
    icon: MapPin,
    title: 'Rutas empresariales personalizadas',
    description:
      'Diseñamos rutas específicas para tu empresa, integrando múltiples puntos de recogida y destinos según la distribución de tu personal.',
    color: 'var(--color-gold)',
    bg: 'rgba(255,215,0,0.06)',
    border: 'rgba(255,215,0,0.2)',
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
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
            Nuestros servicios
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: 'var(--spacing-2)',
              letterSpacing: '-0.02em',
            }}
          >
            Soluciones de transporte{' '}
            <span className="text-gradient-blue">a tu medida</span>
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.0625rem',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Adaptamos nuestros servicios a las necesidades únicas de cada empresa, garantizando puntualidad, seguridad y comodidad.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 'var(--spacing-3)',
          }}
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-hover"
                style={{
                  background: '#FFFFFF',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--spacing-5)',
                  border: `1px solid ${service.border}`,
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Background accent */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${service.color}, transparent)`,
                  }}
                />
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: 'var(--radius-md)',
                    background: service.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 'var(--spacing-3)',
                  }}
                >
                  <Icon size={26} color={service.color} />
                </div>
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    marginBottom: 'var(--spacing-2)',
                    color: 'var(--text-primary)',
                    lineHeight: 1.3,
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9375rem',
                    lineHeight: 1.65,
                  }}
                >
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
