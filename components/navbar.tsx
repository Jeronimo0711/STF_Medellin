'use client'

import Link from 'next/link';
import { useState, useEffect } from 'react'
import { Search, User, ShoppingBag, Menu, X, Target } from 'lucide-react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartCount] = useState(3)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { name: 'Inicio', href: '/'},
    { name: 'Catálogo', href: '/catalogo' },
    { name: 'Nosotros', href: '/location' },
    { name: 'Contacto', href: 'https://api.whatsapp.com/send/?phone=573218740929&text=%C2%A1Hola+STF+Medell%C3%ADn%21+Me+gustar%C3%ADa+m%C3%A1s+informaci%C3%B3n+sobre+sus+productos.&type=phone_number&app_absent=0' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#1A1A1A]/95 backdrop-blur-md border-b border-[#D4AF37]/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group" aria-label="STF Medellin - Inicio">
            <div className="flex flex-col leading-none">
              <span
                className="font-heading text-2xl font-900 tracking-[0.15em] text-white uppercase"
                style={{ fontFamily: 'var(--font-barlow)', fontWeight: 900, letterSpacing: '0.12em' }}
              >
                STF
              </span>
              <span
                className="text-[10px] font-600 tracking-[0.4em] uppercase"
                style={{ color: '#D4AF37', fontFamily: 'var(--font-inter)', fontWeight: 600, letterSpacing: '0.35em' }}
              >
                Medellín
              </span>
            </div>
          </a>

          <nav className="flex gap-8 items-center">
            {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href } 
              className=" text-white hover:text-[#D4AF37] transition-colors duration-300 uppercase tracking-widest text-sm">
              {link.name}
            </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Buscar"
              className="p-2 text-white/70 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <Search size={18} />
            </button>
            <button
              aria-label="Perfil"
              className="p-2 text-white/70 hover:text-[#D4AF37] transition-colors duration-300 hidden sm:flex"
            >
              <User size={18} />
            </button>
            <button
              aria-label={`Carrito de compras, ${cartCount} artículos`}
              className="relative p-2 text-white/70 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: '#D4AF37', color: '#1A1A1A' }}
                  aria-hidden="true"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden p-2 text-white/70 hover:text-[#D4AF37] transition-colors duration-300"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1A1A1A]/98 backdrop-blur-md border-t border-[#D4AF37]/20 mt-2">
          <ul className="flex flex-col py-4 px-6 gap-4" role="navigation">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href="/catalogo"
                  className="text-sm font-medium text-white/80 hover:text-[#D4AF37] transition-colors duration-300 uppercase tracking-widest block py-2"
                  style={{ fontSize: '12px', letterSpacing: '0.12em' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
