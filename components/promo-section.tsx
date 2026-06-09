import { ArrowRight } from 'lucide-react'

export function PromoSection() {
  const categories = [
    {
      title: 'Zapatos',
      slug: 'zapatos', // <--- Añadimos esto
      subtitle: 'Nike, Vans, New Balance',
      count: '120+ estilos',
      gradient: 'from-[#D4AF37]/10 to-transparent',
    },
    {
      title: 'Urbano',
      slug: 'urbano', // <--- Añadimos esto
      subtitle: 'Hoodies, Joggers, Tees',
      count: '200+ prendas',
      gradient: 'from-white/5 to-transparent',
    },
    {
      title: 'Accesorios',
      slug: 'accesorios', // <--- Añadimos esto
      subtitle: 'Gorras, Bags, Chains',
      count: '80+ accesorios',
      gradient: 'from-[#D4AF37]/10 to-transparent',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-label="Categorías">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <a
            key={cat.title}
            href={`/catalogo?category=${cat.slug}`} // <--- CAMBIO AQUÍ: Enviamos el parámetro
            className="group relative p-8 border border-white/10 hover:border-[#D4AF37]/60 transition-all duration-300 overflow-hidden block"
            style={{ background: '#1E1E1E' }}
            aria-label={`Ver categoría ${cat.title}`}
          >
            {/* Gradient hover background */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
            />

            <div className="relative z-10">
              <p
                className="text-xs uppercase tracking-[0.2em] mb-4"
                style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
              >
                {cat.count}
              </p>
              <h3
                className="uppercase mb-2 leading-none"
                style={{
                  fontFamily: 'var(--font-barlow)',
                  fontWeight: 900,
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  color: '#FFFFFF',
                }}
              >
                {cat.title}
              </h3>
              <p className="text-white/40 text-sm mb-6">{cat.subtitle}</p>
              <div className="flex items-center gap-2 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
                <span style={{ fontFamily: 'var(--font-barlow)', fontWeight: 600 }}>Explorar</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1.5 transition-transform duration-300"
                  aria-hidden="true"
                />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
