'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 50, suffix: '+', label: 'Empresas atendidas', color: 'var(--color-blue)' },
  { value: 120, suffix: '+', label: 'Rutas activas', color: 'var(--color-magenta)' },
  { value: 25000, suffix: '+', label: 'Viajes realizados', color: 'var(--color-cyan)' },
  { value: 5, suffix: ' años', label: 'De experiencia', color: 'var(--color-gold)' },
];

function AnimatedCounter({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, color, lineHeight: 1 }}>
      {count.toLocaleString('es-MX')}
      {suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, var(--color-blue) 0%, var(--color-magenta) 100%)',
        padding: 'var(--spacing-10) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Pattern overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          pointerEvents: 'none',
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 'var(--spacing-5)',
            textAlign: 'center',
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.15)',
                  margin: '0 auto var(--spacing-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#FFFFFF' }} />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} color="#FFFFFF" />
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', marginTop: '8px', fontWeight: 500 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
