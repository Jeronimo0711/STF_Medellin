'use client'

import { useState } from 'react'
import { Send, Share2, MessageCircle, Play } from 'lucide-react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  const categories = ['Nuevos Lanzamientos', 'Zapatos', 'Urbano', 'Accesorios']
  const info = ['Sobre Nosotros', 'Guía de Tallas', 'Envíos y Devoluciones', 'FAQ']

  return (
    <footer
      className="border-t border-[#D4AF37]/15 pt-16 pb-8"
      style={{ background: '#131313' }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <p
                className="uppercase leading-none"
                style={{
                  fontFamily: 'var(--font-barlow)',
                  fontWeight: 900,
                  fontSize: '1.8rem',
                  color: '#FFFFFF',
                  letterSpacing: '0.08em',
                }}
              >
                STF
              </p>
              <p
                className="text-[10px] uppercase tracking-[0.4em]"
                style={{ color: '#D4AF37', letterSpacing: '0.35em' }}
              >
                Medellín
              </p>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6" style={{ maxWidth: '220px' }}>
              La tienda multimarca premium del streetwear colombiano. Moda, cultura y actitud.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Share2, label: 'Instagram' },
                { Icon: MessageCircle, label: 'Twitter/X' },
                { Icon: Play, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border border-white/10 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] text-white/40 transition-all duration-300"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Categorías */}
          <div>
            <h3
              className="text-xs uppercase tracking-[0.2em] font-bold mb-5"
              style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
            >
              Categorías
            </h3>
            <ul className="flex flex-col gap-3">
              {categories.map((item) => (
                <li key={item}>
                  <a
                    href="/catalogo"
                    className="text-white/40 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3
              className="text-xs uppercase tracking-[0.2em] font-bold mb-5"
              style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
            >
              Información
            </h3>
            <ul className="flex flex-col gap-3">
              {info.map((item) => (
                <li key={item}>
                  <a
                    href="/location"
                    className="text-white/40 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3
              className="text-xs uppercase tracking-[0.2em] font-bold mb-3"
              style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
            >
              Newsletter
            </h3>
            <p className="text-white/40 text-sm mb-5 leading-relaxed">
              Recibe los nuevos lanzamientos y drops exclusivos antes que nadie.
            </p>
            {subscribed ? (
              <div
                className="flex items-center gap-2 px-4 py-3 border text-sm"
                style={{ borderColor: '#D4AF37', color: '#D4AF37' }}
                role="status"
                aria-live="polite"
              >
                <span>✓</span>
                <span style={{ fontFamily: 'var(--font-barlow)', fontWeight: 600 }}>
                  ¡Suscripción exitosa!
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex" noValidate>
                <div className="relative flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Correo electrónico
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    required
                    className="w-full bg-white/5 border border-[#D4AF37]/20 px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#D4AF37]/60 transition-colors duration-300"
                    style={{ borderRight: 'none' }}
                  />
                </div>
                <button
                  type="submit"
                  aria-label="Suscribirse al newsletter"
                  className="px-4 py-3 flex items-center justify-center transition-all duration-300 hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #D4AF37, #AA7C11)', color: '#1A1A1A' }}
                >
                  <Send size={15} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs" style={{ letterSpacing: '0.05em' }}>
            © 2026 STF Medellín. Todos los derechos reservados.
          </p>
          <p
            className="text-xs uppercase tracking-[0.2em]"
            style={{ color: '#D4AF37', opacity: 0.5, letterSpacing: '0.15em' }}
          >
            Hecho con ♦ en Medellín, Colombia
          </p>
        </div>
      </div>
    </footer>
  )
}
