export function BrandsMarquee() {
  const brands = [
    'NIKE',
    'Y/OUT',
    'FIST',
    'ART DIST',
    'CARHARTT',
    'STÜSSY',
    'NEW ERA',
    'VANS',
    'SUPREME',
    'PALACE',
  ]

  // Duplicate for seamless loop
  const allBrands = [...brands, ...brands]

  return (
    <section
      className="relative py-6 overflow-hidden border-t border-b border-[#D4AF37]/20"
      style={{ background: 'rgba(212, 175, 55, 0.04)' }}
      aria-label="Marcas disponibles"
    >
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#1A1A1A] to-transparent pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#1A1A1A] to-transparent pointer-events-none" />

      <div className="flex" aria-hidden="true">
        <ul className="flex items-center gap-0 animate-marquee whitespace-nowrap" style={{ willChange: 'transform' }}>
          {allBrands.map((brand, i) => (
            <li key={`${brand}-${i}`} className="flex items-center">
              <span
                className="uppercase px-8 font-heading font-bold"
                style={{
                  fontFamily: 'var(--font-barlow)',
                  fontWeight: 800,
                  fontSize: 'clamp(1rem, 2vw, 1.35rem)',
                  color: i % 2 === 0 ? '#D4AF37' : 'rgba(255,255,255,0.35)',
                  letterSpacing: '0.18em',
                }}
              >
                {brand}
              </span>
              <span
                className="text-[#D4AF37]/30 text-lg mx-1 select-none"
                aria-hidden="true"
              >
                ◆
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Screen reader text */}
      <p className="sr-only">
        Marcas disponibles: {brands.join(', ')}
      </p>
    </section>
  )
}
