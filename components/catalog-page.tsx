'use client'

import { useSearchParams } from 'next/navigation' // 1. Importa esto
import Image from 'next/image'
import { useState, useMemo, useEffect } from 'react'
import { ShoppingBag, Star, SlidersHorizontal, X, ChevronDown, ChevronUp } from 'lucide-react'
import { supabase } from '@/lib/supabase'

// ─── Data & Constantes ───────────────────────────────────────────────────────

const CATEGORIES = ['Gorras', 'Busos', 'Zapatos', 'Pantalones']
const SIZES      = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '39', '40', '41', '42', '43', 'UNICA']

const PRICE_RANGES = [
  { label: 'Menos de $150.000',   min: 0,      max: 150000 },
  { label: '$150.000 - $300.000', min: 150000, max: 300000 },
  { label: '$300.000 - $450.000', min: 300000, max: 450000 },
  { label: 'Más de $450.000',     min: 450000, max: Infinity },
]

const PAGE_SIZE = 8

const badgeColors: Record<string, { bg: string; color: string }> = {
  Nuevo:     { bg: 'rgba(212,175,55,0.15)', color: '#D4AF37' },
  Exclusivo: { bg: 'rgba(255,255,255,0.1)', color: '#FFFFFF' },
  Oferta:    { bg: 'rgba(212,175,55,0.2)',  color: '#AA7C11' },
  Limited:   { bg: '#D4AF37',               color: '#1A1A1A' },
}

const colorDots: Record<string, string> = {
  'Blanco / Rojo':  'linear-gradient(135deg, #fff 50%, #e02020 50%)',
  'Negro':          '#1A1A1A',
  'Verde Oliva':    '#6B7A3A',
  'Gris Jaspeado':  '#9CA3AF',
  'Rojo / Negro':   'linear-gradient(135deg, #e02020 50%, #1A1A1A 50%)',
  'Gris Carbón':    '#4B5563',
}

const fmtPrice = (n: number) =>
  '$' + n.toLocaleString('es-CO') + ''


// ─── Product Card ─────────────────────────────────────────────────────────────

// Definimos la estructura que espera la UI
type Product = {
  id: string | number
  nombre: string
  name: string
  brand: string
  category: string
  price: number
  image?: string
  imagenes_array?: string[]
  badge?: string | null
  rating: number
  colorHint: string
  sizes: string[]
}

function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false)
  const badge = product.badge ? badgeColors[product.badge] : null

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault() // Evita que se navegue al hacer clic en "Agregar"
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Lógica para cambiar de imagen
  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault(); // Evita que abra el enlace del producto
    setCurrentImageIndex((prev) => (prev + 1) % (product.imagenes_array?.length || 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImageIndex((prev) => (prev - 1 + (product.imagenes_array?.length || 1)) % (product.imagenes_array?.length || 1));
  };


  return (
    <article className="card-hover group rounded-none bg-[#1E1E1E] overflow-hidden flex flex-col">
      {/* Image */}
      <a href={`/producto/${product.id}`} className="flex flex-col flex-1">
        <div className="relative overflow-hidden bg-[#242424] aspect-square">
          <Image
            // Mostramos la imagen actual del estado o el placeholder
            src={
              product.imagenes_array && product.imagenes_array.length > 0
                ? product.imagenes_array[currentImageIndex]
                : "/placeholder.png"
            }
            alt={product.nombre || "Producto"}
            fill={true}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={false} // Puedes poner true si es la imagen principal de la página
          />

            {/* Botones de Navegación (solo visibles al pasar el mouse) */}
            {product.imagenes_array && product.imagenes_array.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  &#10094;
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  &#10095;
                </button>
              </>
            )}


          {badge && (
            <div
              className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest z-10"
              style={{ background: badge.bg, color: badge.color, backdropFilter: 'blur(4px)' }}
            >
              {product.badge}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-4 gap-2.5">
          <p
            className="text-[10px] font-bold uppercase tracking-[0.2em]"
            style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
          >
            {product.brand}
          </p>

          <h3
            className="text-white font-semibold leading-tight"
            style={{ fontSize: '14px', fontFamily: 'var(--font-barlow)', fontWeight: 600, letterSpacing: '0.02em' }}
          >
            {product.name}
          </h3>

          {/* Color */}
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full border border-white/20 flex-shrink-0"
              style={{ background: colorDots[product.colorHint] ?? '#1A1A1A' }}
              aria-hidden="true"
            />
            <span className="text-white/35 text-[10px] uppercase tracking-widest">{product.colorHint}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <Star size={10} style={{ color: '#D4AF37', fill: '#D4AF37' }} aria-hidden="true" />
            <span className="text-white/80 text-xs font-medium">{product.rating}</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mt-auto pt-1">
            <span
              className="font-bold"
              style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700, fontSize: '16px' }}
            >
              {fmtPrice(product.price)}
            </span>
          </div>

          {/* CTA */}
          <button
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 w-full mt-2 py-2.5 border border-[#D4AF37]/30 hover:border-[#D4AF37] text-white/70 hover:text-[#D4AF37] transition-all duration-300 text-[11px] font-semibold uppercase tracking-widest hover:bg-[#D4AF37]/5"
            style={{ fontFamily: 'var(--font-barlow)', fontWeight: 600 }}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <ShoppingBag
              size={12}
              className={`transition-all duration-300 ${added ? 'scale-125' : ''}`}
              style={{ color: added ? '#D4AF37' : undefined }}
              aria-hidden="true"
            />
            {added ? 'Agregado ✓' : 'Agregar'}
          </button>
        </div>
      </a>
    </article>
  )
}

// ─── Filter Section ───────────────────────────────────────────────────────────

type FilterState = {
  categories: string[]
  sizes: string[]
  priceRange: number | null
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <span
        className="w-4 h-4 flex-shrink-0 border flex items-center justify-center transition-all duration-200"
        style={{
          borderColor: checked ? '#D4AF37' : 'rgba(255,255,255,0.15)',
          background: checked ? '#D4AF37' : 'transparent',
        }}
      >
        {checked && (
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none" aria-hidden="true">
            <path d="M1 3L3 5L7 1" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
        aria-label={label}
      />
      <span
        className="text-[12px] uppercase tracking-widest transition-colors duration-200"
        style={{
          color: checked ? '#D4AF37' : 'rgba(255,255,255,0.5)',
          fontFamily: 'var(--font-barlow)',
          fontWeight: 600,
        }}
      >
        {label}
      </span>
    </label>
  )
}

function FilterGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(true)

  return (
    <div className="border-b border-white/8 pb-5">
      <button
        className="flex items-center justify-between w-full mb-4 group"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span
          className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 group-hover:text-white/60 transition-colors"
          style={{ fontFamily: 'var(--font-barlow)' }}
        >
          {title}
        </span>
        {open
          ? <ChevronUp size={13} className="text-white/30" />
          : <ChevronDown size={13} className="text-white/30" />
        }
      </button>
      {open && <div className="flex flex-col gap-2.5">{children}</div>}
    </div>
  )
}

function FilterSidebar({
  filters,
  setFilters,
  total,
}: {
  filters: FilterState
  setFilters: (f: FilterState) => void
  total: number
}) {
  const toggle = (key: 'categories' | 'sizes', value: string) => {
    const current = filters[key]
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    setFilters({ ...filters, [key]: next })
  }

  const togglePrice = (idx: number) =>
    setFilters({ ...filters, priceRange: filters.priceRange === idx ? null : idx })

  const clearAll = () =>
    setFilters({ categories: [], sizes: [], priceRange: null })

  const hasFilters =
    filters.categories.length > 0 ||
    filters.sizes.length > 0 ||
    filters.priceRange !== null

  return (
    <aside
      className="w-full lg:w-[220px] lg:flex-shrink-0 flex flex-col gap-5"
      aria-label="Filtros de productos"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <p
          className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50"
          style={{ fontFamily: 'var(--font-barlow)' }}
        >
          Filtros
          <span
            className="ml-2 text-[10px] font-semibold px-1.5 py-0.5"
            style={{ background: 'rgba(212,175,55,0.12)', color: '#D4AF37' }}
          >
            {total}
          </span>
        </p>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="text-[10px] uppercase tracking-widest text-white/25 hover:text-white/60 transition-colors flex items-center gap-1"
            style={{ fontFamily: 'var(--font-barlow)', fontWeight: 600 }}
          >
            <X size={10} />
            Limpiar
          </button>
        )}
      </div>

      {/* Categorías */}
      <FilterGroup title="Categoría">
        {CATEGORIES.map((cat) => (
          <FilterCheckbox
            key={cat}
            label={cat}
            checked={filters.categories.includes(cat)}
            onChange={() => toggle('categories', cat)}
          />
        ))}
      </FilterGroup>


      {/* Tallas */}
      <FilterGroup title="Talla">
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggle('sizes', size)}
              className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide border transition-all duration-200"
              style={{
                fontFamily: 'var(--font-barlow)',
                borderColor: filters.sizes.includes(size) ? '#D4AF37' : 'rgba(255,255,255,0.12)',
                color: filters.sizes.includes(size) ? '#D4AF37' : 'rgba(255,255,255,0.4)',
                background: filters.sizes.includes(size) ? 'rgba(212,175,55,0.1)' : 'transparent',
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Precio */}
      <FilterGroup title="Precio">
        {PRICE_RANGES.map((range, idx) => (
          <FilterCheckbox
            key={idx}
            label={range.label}
            checked={filters.priceRange === idx}
            onChange={() => togglePrice(idx)}
          />
        ))}
      </FilterGroup>
    </aside>
  )
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function Pagination({
  page,
  total,
  perPage,
  onPage,
}: {
  page: number
  total: number
  perPage: number
  onPage: (n: number) => void
}) {
  const pages = Math.ceil(total / perPage)
  if (pages <= 1) return null

  const getPages = (): (number | '...')[] => {
    if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
    const result: (number | '...')[] = [1]
    if (page > 3) result.push('...')
    for (let i = Math.max(2, page - 1); i <= Math.min(pages - 1, page + 1); i++) {
      result.push(i)
    }
    if (page < pages - 2) result.push('...')
    result.push(pages)
    return result
  }

  return (
    <nav className="flex flex-col items-center gap-4 mt-16 pt-10 border-t border-white/6" aria-label="Paginación del catálogo">
      <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'rgba(255,255,255,0.25)', fontFamily: 'var(--font-barlow)', fontWeight: 600 }}>
        Página <span style={{ color: '#D4AF37' }}>{page}</span> de {pages} &nbsp;·&nbsp;{total} producto{total !== 1 ? 's' : ''}
      </p>

      <div className="flex items-center gap-1.5">
        <button onClick={() => onPage(page - 1)} disabled={page === 1} className="flex items-center gap-2 px-4 py-2.5 border text-[11px] uppercase tracking-widest transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed hover:border-[#D4AF37]/50 hover:text-[#D4AF37]" style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700, borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)' }}>
          ← Anterior
        </button>

        <div className="flex items-center gap-1">
          {getPages().map((n, idx) =>
            n === '...' ? (
              <span key={`ellipsis-${idx}`} className="w-9 h-9 flex items-center justify-center text-white/20 text-sm select-none">···</span>
            ) : (
              <button key={n} onClick={() => onPage(n)} className="w-9 h-9 flex items-center justify-center text-[12px] font-bold border transition-all duration-200 hover:border-[#D4AF37]/50 hover:text-[#D4AF37]" style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700, borderColor: n === page ? '#D4AF37' : 'rgba(255,255,255,0.1)', color: n === page ? '#D4AF37' : 'rgba(255,255,255,0.35)', background: n === page ? 'rgba(212,175,55,0.1)' : 'transparent', boxShadow: n === page ? '0 0 14px rgba(212,175,55,0.3)' : 'none' }}>
                {n}
              </button>
            )
          )}
        </div>

        <button onClick={() => onPage(page + 1)} disabled={page === pages} className="flex items-center gap-2 px-4 py-2.5 border text-[11px] uppercase tracking-widest transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed hover:border-[#D4AF37]/50 hover:text-[#D4AF37]" style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700, borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)' }}>
          Siguiente →
        </button>
      </div>
    </nav>
  )
}

// ─── Main Catalog ─────────────────────────────────────────────────────────────

export default function CatalogPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category') // 2. Captura el valor

  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    sizes: [],
    priceRange: null,
  })
  const [page, setPage] = useState(1)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [sort, setSort] = useState<'relevance' | 'price_asc' | 'price_desc'>('relevance')

  // Cargar productos de Supabase y adaptarlos
  useEffect(() => {
    if (categoryParam) {
      // Actualizamos el estado 'filters' con la categoría que viene de la URL
      setFilters((prev) => ({
        ...prev,
        categories: [categoryParam] // Esto "activa" la categoría en tu lógica de filtrado
      }));
      
      console.log("Filtro aplicado automáticamente:", categoryParam);
    }
  },[categoryParam]);
  
    useEffect(() => {
    async function loadData() {
    setLoading(true);
    try {
      // 1. Ejecutamos todas las consultas en paralelo para mayor velocidad
      const [
        { data: productosData, error: errorProd },
        { data: categoriasData },
        { data: variantesData }
      ] = await Promise.all([
        supabase.from('productos').select('*'),
        supabase.from('categorias').select('*'),
        supabase.from('variantes').select('*')
      ]);

      if (errorProd) throw errorProd;

      // 2. Armamos el diccionario de categorías (más rápido para buscar)
      const mapaCategorias: Record<string, string> = {};
      if (categoriasData) {
        categoriasData.forEach((cat: any) => {
          mapaCategorias[String(cat.id).trim()] = cat.nombre;
        });
      }

      // 3. Procesamos los productos
      if (productosData) {
        const mappedData = productosData.map((dbItem: any) => {
          // Filtramos variantes de este producto una sola vez
          const variantesDelProducto = (variantesData || []).filter(
            (v: any) => v.producto_id === dbItem.id
          );

          // Extraemos tallas y colores únicos
          const tallasUnicas = [...new Set(variantesDelProducto.map((v: any) => v.talla))];
          const coloresUnicos = [...new Set(variantesDelProducto.map((v: any) => v.color))].join(', ');

          // Buscamos nombre de categoría
          const prodCatId = String(dbItem.categoria_id || '').trim();
          const nombreEncontrado = mapaCategorias[prodCatId] || 'Sin categoría';

          return {
            id: dbItem.id,
            nombre: dbItem.nombre || 'Sin nombre',
            name: dbItem.nombre || 'Sin nombre',
            brand: dbItem.marca || 'STF',
            category: nombreEncontrado,
            price: Number(dbItem.precio_base) || 0,
            image: (Array.isArray(dbItem.imagenes_array) && dbItem.imagenes_array.length > 0)
              ? dbItem.imagenes_array[0]
              : '/placeholder.png',
            imagenes_array: dbItem.imagenes_array || [],
            badge: 'Nuevo',
            rating: Number(dbItem.estrellas) || 0,
            colorHint: coloresUnicos,
            sizes: tallasUnicas
          };
        });

        console.log("Datos cargados correctamente:", mappedData);
        setAllProducts(mappedData);
      }
    } catch (err) {
      console.error("Error al cargar datos:", err);
    } finally {
      setLoading(false); // Esto asegura que el mensaje de "cargando" siempre desaparezca
    }
  }

  loadData();
  }, [categoryParam, setFilters]); // Asegúrate de que las dependencias sean correctas

  const filtered = useMemo(() => {
    console.log("--- DEBUG FILTRO ---");
    console.log("A. Categoría seleccionada en el botón:", filters.categories);

    let result = [...allProducts]

    // 1. FILTRO DE CATEGORÍAS
    if (filters.categories.length > 0) {
      result = result.filter((p) => {
        const catProducto = p.category.trim().toLowerCase();
        const catFiltros = filters.categories.map(c => c.trim().toLowerCase());
        
        const pasaElFiltro = catFiltros.includes(catProducto);
        
        // 🕵️ ESTO NOS DIRÁ EXACTAMENTE POR QUÉ SE ESCONDE
        console.log(`¿El producto '${p.name}' (Categoría: '${catProducto}') pasa el filtro? ->`, pasaElFiltro);
        
        return pasaElFiltro;
      });
    }

    // 2. FILTRO DE TALLAS
    if (filters.sizes.length > 0) {
      result = result.filter((p) => filters.sizes.some((s) => p.sizes.includes(s)))
    }

    // 3. FILTRO DE PRECIOS
    if (filters.priceRange !== null) {
      const range = PRICE_RANGES[filters.priceRange]
      result = result.filter((p) => p.price >= range.min && p.price <= range.max)
    }

    // 4. ORDENAMIENTO
    if (sort === 'price_asc')  result.sort((a, b) => a.price - b.price)
    if (sort === 'price_desc') result.sort((a, b) => b.price - a.price)

    return result
  }, [filters, sort, allProducts])

  const paginated = useMemo(
    () => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page]
  )

  const handleFilter = (f: FilterState) => {
    setFilters(f)
    setPage(1)
  }

  const handleSort = (s: typeof sort) => {
    setSort(s)
    setPage(1)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1A1A1A] flex items-center justify-center">
        <p className="text-[#D4AF37] tracking-widest uppercase text-sm animate-pulse" style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700 }}>
          Cargando inventario...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#1A1A1A] pt-20 pb-24">
      {/* Page header */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 border-b border-white/6">
        <p
          className="text-[10px] uppercase tracking-[0.3em] mb-2"
          style={{ color: '#D4AF37', fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
        >
          STF Medellín
        </p>
        <h1
          className="uppercase leading-none"
          style={{
            fontFamily: 'var(--font-barlow)',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
          }}
        >
          Catálogo{' '}
          <span style={{ color: '#D4AF37' }}>Completo</span>
        </h1>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Toolbar */}
        <div className="flex items-center justify-between py-5 border-b border-white/6 mb-8">
          {/* Mobile filter toggle */}
          <button
            className="lg:hidden flex items-center gap-2 px-4 py-2 border border-white/15 hover:border-[#D4AF37]/60 transition-colors"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            aria-expanded={mobileFiltersOpen}
            aria-label="Abrir filtros"
          >
            <SlidersHorizontal size={14} className="text-white/50" />
            <span
              className="text-[11px] uppercase tracking-widest text-white/50"
              style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
            >
              Filtros
            </span>
          </button>

          <p
            className="text-[11px] uppercase tracking-widest hidden lg:block"
            style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-barlow)' }}
          >
            {filtered.length} producto{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] uppercase tracking-widest text-white/25 hidden sm:block"
              style={{ fontFamily: 'var(--font-barlow)', fontWeight: 600 }}
            >
              Ordenar:
            </span>
            {(
              [
                { value: 'relevance',  label: 'Relevancia' },
                { value: 'price_asc',  label: 'Menor precio' },
                { value: 'price_desc', label: 'Mayor precio' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSort(opt.value)}
                className="px-3 py-1.5 text-[10px] uppercase tracking-wide border transition-all duration-200"
                style={{
                  fontFamily: 'var(--font-barlow)',
                  fontWeight: 700,
                  borderColor: sort === opt.value ? '#D4AF37' : 'rgba(255,255,255,0.1)',
                  color: sort === opt.value ? '#D4AF37' : 'rgba(255,255,255,0.3)',
                  background: sort === opt.value ? 'rgba(212,175,55,0.08)' : 'transparent',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile filters panel */}
        {mobileFiltersOpen && (
          <div className="lg:hidden mb-8 p-5 border border-white/8 bg-[#1E1E1E]">
            <div className="flex items-center justify-between mb-5">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50"
                style={{ fontFamily: 'var(--font-barlow)' }}
              >
                Filtros
              </span>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="text-white/30 hover:text-white/60 transition-colors"
                aria-label="Cerrar filtros"
              >
                <X size={16} />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              setFilters={handleFilter}
              total={filtered.length}
            />
          </div>
        )}

        {/* Body: sidebar + grid */}
        <div className="flex gap-10 lg:gap-14 items-start">
          {/* Desktop sidebar */}
          <div className="hidden lg:block sticky top-24 self-start">
            <FilterSidebar
              filters={filters}
              setFilters={handleFilter}
              total={filtered.length}
            />
          </div>

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            {paginated.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <p
                  className="text-white/20 uppercase tracking-widest text-sm"
                  style={{ fontFamily: 'var(--font-barlow)', fontWeight: 700 }}
                >
                  Sin resultados
                </p>
                <p className="text-white/15 text-xs">Intenta con otros filtros</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            <Pagination
              page={page}
              total={filtered.length}
              perPage={PAGE_SIZE}
              onPage={(n) => {
                setPage(n)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
