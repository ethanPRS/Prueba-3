'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Solicitud de Cotización',
    description:
      'Contáctanos vía formulario, teléfono o WhatsApp. Cuéntanos tus necesidades: número de empleados, rutas y horarios.',
    color: 'var(--color-blue)',
  },
  {
    number: '02',
    title: 'Análisis de Ruta',
    description:
      'Nuestro equipo analiza la distribución de tu personal y diseña rutas optimizadas que maximizan eficiencia y puntualidad.',
    color: 'var(--color-magenta)',
  },
  {
    number: '03',
    title: 'Configuración del Servicio',
    description:
      'Asignamos conductores, vehículos y horarios. Coordinamos todos los detalles antes del primer viaje.',
    color: 'var(--color-cyan)',
  },
  {
    number: '04',
    title: 'Inicio del Servicio',
    description:
      'Tu equipo comienza a disfrutar del traslado con puntualidad garantizada. Monitoreo continuo y soporte permanente.',
    color: 'var(--color-gold)',
  },
];

export default function Process() {
  return (
    <section
      id="proceso"
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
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
            Cómo trabajamos
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            Del primer contacto al{' '}
            <span className="text-gradient-blue">primer viaje</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--spacing-3)',
            position: 'relative',
          }}
        >
          {/* Connector line (desktop only) */}
          <div
            style={{
              position: 'absolute',
              top: '40px',
              left: '12.5%',
              right: '12.5%',
              height: '2px',
              background: 'linear-gradient(90deg, var(--color-blue), var(--color-magenta), var(--color-cyan), var(--color-gold))',
              opacity: 0.3,
              pointerEvents: 'none',
            }}
            className="process-connector"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{ textAlign: 'center', padding: 'var(--spacing-3)' }}
            >
              {/* Step number badge */}
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${step.color}22, ${step.color}08)`,
                  border: `2px solid ${step.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto var(--spacing-3)',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <span
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: step.color,
                  }}
                >
                  {step.number}
                </span>
              </div>

              <h3
                style={{
                  fontSize: '1.0625rem',
                  fontWeight: 700,
                  marginBottom: 'var(--spacing-2)',
                  color: 'var(--text-primary)',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  lineHeight: 1.65,
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .process-connector { display: none; }
        }
      `}</style>
    </section>
  );
}
