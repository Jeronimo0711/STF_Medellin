import Image from 'next/image'
import { ArrowRight, Pointer, Zap } from 'lucide-react'

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden scanlines"
      aria-label="Sección principal"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Cultura urbana premium en Medellín"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/70 via-[#1A1A1A]/50 to-[#1A1A1A]" />
        {/* Side vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/60 via-transparent to-[#1A1A1A]/60" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/5 backdrop-blur-sm">
          <Zap size={12} style={{ color: '#D4AF37' }} aria-hidden="true" />
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.25em]"
            style={{ color: '#D4AF37' }}
          >
            Nueva Pagina 2026
          </span>
        </div>

        {/* Pre-title */}
        <p
          className="animate-fade-in-up-delay-1 uppercase tracking-[0.35em] text-white/50 mb-3"
          style={{
            fontFamily: 'var(--font-barlow)',
            fontWeight: 600,
            fontSize: 'clamp(0.65rem, 1.5vw, 0.85rem)',
          }}
        >
          Un dia más en 
        </p>

        {/* Main title — STF MEDELLÍN como protagonista */}
        <h1
          className="animate-fade-in-up-delay-1 uppercase leading-none mb-6"
          style={{
            fontFamily: 'var(--font-barlow)',
            fontWeight: 900,
            fontSize: 'clamp(3.5rem, 13vw, 11rem)',
            letterSpacing: '-0.02em',
            color: '#D4AF37',
            textShadow:
              '0 0 30px rgba(212,175,55,0.55), 0 0 70px rgba(212,175,55,0.25), 0 0 120px rgba(212,175,55,0.1)',
            lineHeight: 0.95,
          }}
          aria-label="STF Medellín"
        >
          STF<br />
          <span style={{ color: '#FFFFFF', textShadow: 'none' }}>MEDELLÍN</span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up-delay-2 text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ fontSize: 'clamp(0.95rem, 2vw, 1.15rem)' }}
        >
          Marcas locales e internacionales. Desde las calles de Medellín hasta el mundo —
          Nike, Y/OUT, FIST, ART DIST y más en un solo lugar.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/catalogo">
            <button
            className="group relative flex items-center gap-3 px-8 py-4 rounded-none font-semibold uppercase tracking-widest text-sm transition-all duration-300 glow-gold hover:glow-gold"
            style={{
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #D4AF37, #AA7C11)',
              color: '#1A1A1A',
              fontFamily: 'var(--font-barlow)',
              fontWeight: 700,
              letterSpacing: '0.12em',
              fontSize: '13px',
            }}
            aria-label="Explorar la colección completa"
          >
            Explorar Colección
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
          </button>
          </a>
          <a href="/catalogo">
            <button
            className="flex items-center gap-3 px-8 py-4 border border-white/20 hover:border-[#D4AF37]/60 text-white/80 hover:text-white font-semibold uppercase tracking-widest text-sm transition-all duration-300"
            style={{
              cursor: 'pointer',
              fontFamily: 'var(--font-barlow)',
              fontWeight: 700,
              letterSpacing: '0.12em',
              fontSize: '13px',
              
            }}
            aria-label="Ver nuevos lanzamientos"
          >
            Nuevos Lanzamientos
          </button>
          </a>
        </div>

        {/* Stats row */}
        <div className="animate-fade-in-up-delay-3 flex items-center justify-center gap-12 mt-16 pt-8 border-t border-white/10">
          {[
            { value: '500+', label: 'Productos' },
            { value: '20+', label: 'Marcas' },
            { value: 'COL', label: 'Envíos nacionales' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="font-heading text-2xl font-bold"
                style={{ fontFamily: 'var(--font-barlow)', color: '#D4AF37', fontWeight: 800 }}
              >
                {stat.value}
              </p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-1" style={{ fontSize: '10px' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A1A1A] to-transparent z-10" />
    </section>
  )
}
