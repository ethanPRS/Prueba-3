'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, CheckCircle, Building2, User, Phone, Mail, Users, MapPin, FileText, type LucideIcon } from 'lucide-react';

interface FormData {
  empresa: string;
  nombre: string;
  telefono: string;
  email: string;
  empleados: string;
  ubicacion: string;
  mensaje: string;
}

const initialForm: FormData = {
  empresa: '',
  nombre: '',
  telefono: '',
  email: '',
  empleados: '',
  ubicacion: '',
  mensaje: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — replace with Resend / API call
    await new Promise((r) => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
    setForm(initialForm);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px 14px 44px',
    border: '1.5px solid rgba(0,0,0,0.1)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9375rem',
    fontFamily: 'var(--font-sans)',
    color: 'var(--text-primary)',
    background: '#FFFFFF',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    display: 'block',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  };

  const iconStyle: React.CSSProperties = {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
  };

  const Field = ({ label, name, type = 'text', placeholder, icon: Icon }: {
    label: string;
    name: keyof FormData;
    type?: string;
    placeholder: string;
    icon: LucideIcon;
  }) => (
    <div>
      <label style={labelStyle}>{label}</label>
      <div style={{ position: 'relative' }}>
        <div style={iconStyle}>
          <Icon size={16} color="var(--text-secondary)" />
        </div>
        <input
          type={type}
          name={name}
          value={form[name]}
          onChange={handleChange}
          placeholder={placeholder}
          required
          style={inputStyle}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--color-blue)';
            e.target.style.boxShadow = '0 0 0 3px rgba(26,0,255,0.08)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(0,0,0,0.1)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>
    </div>
  );

  return (
    <section
      id="contacto"
      className="section-padding"
      style={{
        background: 'var(--bg-secondary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG decoration */}
      <div
        style={{
          position: 'absolute',
          top: '-200px',
          right: '-200px',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,0,255,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--spacing-8)',
            alignItems: 'start',
          }}
        >
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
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
              Solicita tu cotización
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: 'var(--spacing-3)',
              }}
            >
              El traslado seguro de tu<br />
              equipo empieza{' '}
              <span className="text-gradient-blue">aquí</span>
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.0625rem',
                lineHeight: 1.7,
                marginBottom: 'var(--spacing-5)',
              }}
            >
              Un traslado confiable reduce el estrés de tus empleados y mejora su productividad desde el primer viaje. Cuéntanos sobre tu empresa y te diseñamos una solución a medida.
            </p>

            {/* Contact blocks */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
              {[
                { icon: Phone, label: 'Teléfono / WhatsApp', value: '+52 81 0000-0000', color: 'var(--color-blue)' },
                { icon: Mail, label: 'Correo electrónico', value: 'contacto@salvitransporte.mx', color: 'var(--color-magenta)' },
                { icon: MapPin, label: 'Ubicación', value: 'Monterrey, Nuevo León', color: 'var(--color-cyan)' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--radius-sm)',
                      background: `${color}14`,
                      border: `1px solid ${color}30`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color={color} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{label}</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/528100000000?text=Hola%2C%20me%20interesa%20cotizar%20transporte%20de%20personal%20para%20mi%20empresa."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: '#25D366',
                color: '#FFFFFF',
                padding: '14px 24px',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 700,
                fontSize: '1rem',
                marginTop: 'var(--spacing-4)',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,211,102,0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              <MessageCircle size={20} />
              Contactar por WhatsApp
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--spacing-5)',
                boxShadow: '0 16px 64px rgba(0,0,0,0.08)',
                border: '1px solid rgba(0,0,0,0.05)',
              }}
            >
              {sent ? (
                <div style={{ textAlign: 'center', padding: 'var(--spacing-8) 0' }}>
                  <div
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '50%',
                      background: 'rgba(26,0,255,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto var(--spacing-3)',
                    }}
                  >
                    <CheckCircle size={36} color="var(--color-blue)" />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-2)' }}>
                    ¡Solicitud enviada!
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    Te contactaremos en menos de 24 horas con tu cotización personalizada.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    style={{ marginTop: 'var(--spacing-3)', color: 'var(--color-blue)', fontWeight: 600, cursor: 'pointer', background: 'none', border: 'none', fontSize: '0.9rem' }}
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)' }}>
                    <Field label="Empresa" name="empresa" placeholder="Nombre de tu empresa" icon={Building2} />
                    <Field label="Nombre" name="nombre" placeholder="Tu nombre completo" icon={User} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2)' }}>
                    <Field label="Teléfono" name="telefono" type="tel" placeholder="+52 81 0000-0000" icon={Phone} />
                    <Field label="Email" name="email" type="email" placeholder="tu@empresa.com" icon={Mail} />
                  </div>
                  <Field label="Número de empleados" name="empleados" placeholder="Ej: 30 empleados" icon={Users} />
                  <Field label="Ubicación del servicio" name="ubicacion" placeholder="Ej: San Nicolás, N.L." icon={MapPin} />
                  <div>
                    <label style={labelStyle}>Mensaje</label>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '14px', top: '14px', pointerEvents: 'none' }}>
                        <FileText size={16} color="var(--text-secondary)" />
                      </div>
                      <textarea
                        name="mensaje"
                        value={form.mensaje}
                        onChange={handleChange}
                        placeholder="Cuéntanos sobre tus rutas, horarios y necesidades especiales..."
                        rows={4}
                        style={{ ...inputStyle, paddingTop: '14px', resize: 'vertical', minHeight: '100px' }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'var(--color-blue)';
                          e.target.style.boxShadow = '0 0 0 3px rgba(26,0,255,0.08)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(0,0,0,0.1)';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                    style={{ width: '100%', padding: '16px', fontSize: '1.0625rem', justifyContent: 'center' }}
                  >
                    <span>{loading ? 'Enviando...' : 'Solicitar Cotización Gratis'}</span>
                    {!loading && <Send size={18} />}
                  </button>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                    🔒 Tu información es privada y segura. Sin spam.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
