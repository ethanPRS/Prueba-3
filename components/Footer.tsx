'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Linkedin, Facebook, MessageCircle } from 'lucide-react';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#flotilla', label: 'Flotilla' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#contacto', label: 'Contacto' },
];

const services = [
  'Transporte diario de empleados',
  'Transporte empresarial programado',
  'Transporte por turnos laborales',
  'Rutas personalizadas',
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        background: 'var(--bg-dark-alt)',
        color: 'rgba(255,255,255,0.7)',
        padding: 'var(--spacing-10) 0 var(--spacing-4)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top gradient accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, var(--color-blue), var(--color-magenta), var(--color-cyan), var(--color-gold))',
        }}
      />

      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--spacing-6)',
            marginBottom: 'var(--spacing-8)',
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ marginBottom: 'var(--spacing-3)' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>
                <span style={{ color: 'var(--color-blue)' }}>SA</span>
                <span style={{ color: 'var(--color-magenta)' }}>L</span>
                <span style={{ color: 'var(--color-blue)' }}>V</span>
                <span style={{ color: 'var(--color-magenta)' }}>I</span>
                <span style={{ color: 'var(--color-gold)', fontSize: '0.5em', verticalAlign: 'super' }}>●</span>
              </div>
              <div style={{ color: 'var(--color-cyan)', fontSize: '0.8rem', fontStyle: 'italic', marginTop: '4px' }}>
                Contigo a todas partes
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, marginBottom: 'var(--spacing-3)', maxWidth: '220px' }}>
              Transporte seguro y puntual para el personal de tu empresa en Monterrey y Nuevo León.
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn', color: '#0A66C2' },
                { icon: Facebook, href: '#', label: 'Facebook', color: '#1877F2' },
                { icon: MessageCircle, href: 'https://wa.me/528100000000', label: 'WhatsApp', color: '#25D366' },
              ].map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = color + '22';
                    e.currentTarget.style.borderColor = color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  }}
                >
                  <Icon size={18} color={color} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.9rem', marginBottom: 'var(--spacing-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Navegación
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    style={{
                      color: 'rgba(255,255,255,0.6)',
                      fontSize: '0.875rem',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'color 0.2s',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-cyan)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.9rem', marginBottom: 'var(--spacing-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Servicios
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {services.map((s) => (
                <li key={s} style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.9rem', marginBottom: 'var(--spacing-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Contacto
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: Phone, text: '+52 81 0000-0000', href: 'tel:+528100000000' },
                { icon: Mail, text: 'contacto@salvitransporte.mx', href: 'mailto:contacto@salvitransporte.mx' },
                { icon: MapPin, text: 'Monterrey, Nuevo León', href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <a
                  key={text}
                  href={href}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: '0.875rem',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-cyan)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                >
                  <Icon size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: 'var(--spacing-3)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--spacing-2)',
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
            © {new Date().getFullYear()} SALVI Transporte de Personal. Todos los derechos reservados.
          </p>
          <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
            {['Aviso de Privacidad', 'Términos de Servicio'].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: '0.8rem',
                  color: 'rgba(255,255,255,0.4)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.8)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <motion.a
        href="https://wa.me/528100000000?text=Hola%2C%20me%20interesa%20cotizar%20transporte%20de%20personal."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
          zIndex: 999,
          textDecoration: 'none',
        }}
      >
        <MessageCircle size={26} color="#FFFFFF" fill="white" />
      </motion.a>
    </footer>
  );
}
