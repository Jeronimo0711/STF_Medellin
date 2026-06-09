"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Trash2, PlusCircle, Save, Package, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Category = "Zapatos" | "Urbano" | "Accesorios"

interface Categoria {
  id: string; // o number, dependiendo de tu base de datos
  nombre: string;
}

interface ProductDetails {
  name: string
  brand: string
  category: Category | ""
  basePrice: string
  images: string[]
  description: string, // Nuevo
  stars: string,
}

interface Variant {
  id: string
  size: string
  color: string
  stock: string
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const CATEGORIES: Category[] = ["Zapatos", "Urbano", "Accesorios"]

function createVariant(): Variant {
  return { id: crypto.randomUUID(), size: "", color: "", stock: "" }
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function SectionCard({
  icon,
  label,
  title,
  children,
}: {
  icon: React.ReactNode
  label: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-[#1E1E1E] border border-[var(--gold)]/20 p-8 relative">
      {/* Corner accents */}
      <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-[var(--gold)]/50" />
      <span className="absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-[var(--gold)]/50" />
      <span className="absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-[var(--gold)]/50" />
      <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-[var(--gold)]/50" />

      <div className="mb-7 flex items-start gap-3">
        <span className="mt-0.5 text-[var(--gold)]">{icon}</span>
        <div>
          <p className="font-heading text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-0.5">
            {label}
          </p>
          <h2 className="font-heading font-bold text-xl text-foreground tracking-tight">
            {title}
          </h2>
        </div>
      </div>

      {children}
    </div>
  )
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-xs uppercase tracking-widest text-muted-foreground"
    >
      {children}
    </label>
  )
}

const inputClass =
  "bg-[var(--background)] border border-[var(--gold)]/25 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors duration-200 w-full"

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function AddProductPage() {
  const [details, setDetails] = useState<ProductDetails>({
    name: "",
    brand: "",
    category: "",
    basePrice: "",
    images: ["","",""],
    description: "", // Nuevo
    stars: "",      // Nuevo, por defecto
  })
  const [variants, setVariants] = useState<Variant[]>([createVariant()])
  const [isLoading, setIsLoading] = useState(false)

  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
  async function fetchCategorias() {
    // 2. Especifica el tipo en el select si es necesario o deja que TS lo infiera
    const { data, error } = await supabase.from("categorias").select("id, nombre");
    
    if (error) {
      console.error("Error al cargar categorías:", error);
    } else if (data) {
      setCategorias(data as Categoria[]);
    }
  }
  fetchCategorias();
}, []);

  // -------------------------------------------------------------------------
  // Detail handlers
  // -------------------------------------------------------------------------

  function handleDetailChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setDetails((prev) => ({ ...prev, [name]: value }))
  }

  // -------------------------------------------------------------------------
  // Variant handlers
  // -------------------------------------------------------------------------

  function addVariant() {
    setVariants((prev) => [...prev, createVariant()])
  }

  function removeVariant(id: string) {
    setVariants((prev) => prev.filter((v) => v.id !== id))
  }

  function updateVariant(id: string, field: keyof Omit<Variant, "id">, value: string) {
    setVariants((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value } : v))
    )
  }

  // -------------------------------------------------------------------------
  // Submit
  // -------------------------------------------------------------------------

  async function handleSave() {
    setIsLoading(true);

    try {
      // 1. Insertar el Producto
      // Ajustamos los nombres de las columnas a tu estructura real
      const { data: product, error: productError } = await supabase
        .from("productos")
        .insert({
          nombre: details.name,            // Cambiado de 'name' a 'nombre'
          marca: details.brand,            // Cambiado de 'brand' a 'marca'
          categoria_id: details.category, // <--- Aquí asignas el ID que viene del select
          precio_base: parseFloat(details.basePrice) || 0,
          // Dentro de tu objeto .insert({ ... })
          imagenes_array: details.images.filter(url => url.trim() !== ''),
          // categoria_id: ... (Si tienes el ID, agrégalo aquí)
          descripcion: details.description,
          estrellas: parseInt(details.stars, 10) || 5,
        })
        .select()
        .single();

      if (productError) throw productError;

      // 2. Insertar las Variantes
      const variantsToInsert = variants.map((v) => ({
        producto_id: product.id,           // Cambiado de 'product_id' a 'producto_id'
        talla: v.size,
        color: v.color,
        stock: parseInt(v.stock, 10) || 0,
        // precio_extra: ... (Si necesitas este campo, agrégalo aquí)
      }));

      const { error: variantError } = await supabase
        .from("variantes")
        .insert(variantsToInsert);

      if (variantError) throw variantError;

      alert("¡Producto guardado exitosamente!");
      
      // Limpieza
      setDetails({ name: "", brand: "", category: "", basePrice: "", images: ["","",""], description: "", stars: "" });
      setVariants([createVariant()]);

    } catch (error) {
      console.error("DETALLE DEL ERROR DE SUPABASE:", error);
      alert("Error al guardar. Revisa la consola (F12) para ver el detalle.");
    } finally {
      setIsLoading(false);
    }
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    <div className="min-h-screen bg-[var(--background)] text-foreground">
      {/* Page header */}
      <header className="border-b border-[var(--gold)]/15 bg-[#111111]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center gap-4">
          <span className="w-1 h-8 bg-[var(--gold)]" aria-hidden="true" />
          <div>
            <p className="font-heading text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
              Panel de Administración
            </p>
            <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground tracking-tight uppercase leading-none mt-0.5">
              Agregar Producto
            </h1>
          </div>
        </div>
      </header>

      <main className="bg-[#303030]max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">

        {/* ------------------------------------------------------------------ */}
        {/* Card 1 — Detalles del Producto                                      */}
        {/* ------------------------------------------------------------------ */}
        <SectionCard
          icon={<Package size={20} strokeWidth={1.5} />}
          label="Información general"
          title="Detalles del Producto"
        >
          <div className="flex flex-col gap-6">
            {/* Row 1: Nombre + Marca */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="name">Nombre del producto</FieldLabel>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={details.name}
                  onChange={handleDetailChange}
                  placeholder="Ej. Air Force 1 Shadow"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="brand">Marca</FieldLabel>
                <input
                  id="brand"
                  name="brand"
                  type="text"
                  value={details.brand}
                  onChange={handleDetailChange}
                  placeholder="Ej. Nike, Adidas, New Balance"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Row 2: Categoría + Precio Base */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="category">Categoría</FieldLabel>
                <select
                  id="category"
                  name="category"
                  value={details.category}
                  onChange={handleDetailChange}
                  className={`${inputClass} appearance-none cursor-pointer`}
                >
                  <option value="" disabled>
                    Selecciona una categoría
                  </option>
                  {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="basePrice">Precio base (COP)</FieldLabel>
                <input
                  id="basePrice"
                  name="basePrice"
                  type="number"
                  min={0}
                  value={details.basePrice}
                  onChange={handleDetailChange}
                  placeholder="Ej. 280000"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="description">Descripción</FieldLabel>
              <textarea
                id="description"
                name="description"
                value={details.description}
                onChange={handleDetailChange}
                placeholder="Describe el producto..."
                className={inputClass + " min-h-[100px]"}
              />
          </div>

          {/* Nueva fila: Estrellas */}
          <div className="flex flex-col gap-1.5">
            <FieldLabel htmlFor="stars">Calificación (1-5)</FieldLabel>
            <input
              id="stars"
              name="stars"
              type="number"
              min={1}
              max={5}
              value={details.stars}
              onChange={handleDetailChange}
              className={inputClass}
            />
          </div>
            </div>

            {/* Row 3: URLs de las imágenes */}
            <div className="flex flex-col gap-3">
              <FieldLabel htmlFor="images">URLs de las imágenes (3)</FieldLabel>
              {[0, 1, 2].map((index) => (
                <input
                  key={index}
                  type="url"
                  placeholder={`URL Imagen ${index + 1}`}
                  value={details.images[index]}
                  onChange={(e) => {
                    const newImages = [...details.images];
                    newImages[index] = e.target.value;
                    setDetails((prev) => ({ ...prev, images: newImages }));
                  }}
                  className={inputClass}
                />
              ))}
            </div>
          </div>
        </SectionCard>

        {/* ------------------------------------------------------------------ */}
        {/* Card 2 — Variantes dinámicas                                        */}
        {/* ------------------------------------------------------------------ */}
        <SectionCard
          icon={<Layers size={20} strokeWidth={1.5} />}
          label="Stock y disponibilidad"
          title="Variantes del Producto"
        >
          <div className="flex flex-col gap-4">
            {/* Column headers */}
            <div className="hidden sm:grid sm:grid-cols-[1fr_1fr_1fr_auto] gap-4 pb-1 border-b border-[var(--gold)]/10">
              {["Talla", "Color", "Stock", ""].map((h) => (
                <span key={h} className="text-xs uppercase tracking-widest text-muted-foreground/60">
                  {h}
                </span>
              ))}
            </div>

            {/* Variant rows */}
            {variants.map((variant, index) => (
              <div
                key={variant.id}
                className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-4 items-center"
              >
                {/* Talla */}
                <div className="flex flex-col gap-1 sm:gap-0">
                  <span className="sm:hidden text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    Talla
                  </span>
                  <input
                    type="text"
                    aria-label={`Talla variante ${index + 1}`}
                    value={variant.size}
                    onChange={(e) => updateVariant(variant.id, "size", e.target.value)}
                    placeholder="Ej. 42, M, XL"
                    className={inputClass}
                  />
                </div>

                {/* Color */}
                <div className="flex flex-col gap-1 sm:gap-0">
                  <span className="sm:hidden text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    Color
                  </span>
                  <input
                    type="text"
                    aria-label={`Color variante ${index + 1}`}
                    value={variant.color}
                    onChange={(e) => updateVariant(variant.id, "color", e.target.value)}
                    placeholder="Ej. Negro, Blanco"
                    className={inputClass}
                  />
                </div>

                {/* Stock */}
                <div className="flex flex-col gap-1 sm:gap-0">
                  <span className="sm:hidden text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    Stock
                  </span>
                  <input
                    type="number"
                    min={0}
                    aria-label={`Stock variante ${index + 1}`}
                    value={variant.stock}
                    onChange={(e) => updateVariant(variant.id, "stock", e.target.value)}
                    placeholder="0"
                    className={inputClass}
                  />
                </div>

                {/* Delete button */}
                <button
                  type="button"
                  onClick={() => removeVariant(variant.id)}
                  disabled={variants.length === 1}
                  aria-label={`Eliminar variante ${index + 1}`}
                  className="self-center p-2 text-muted-foreground hover:text-red-400 disabled:opacity-25 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <Trash2 size={16} strokeWidth={1.5} />
                </button>
              </div>
            ))}

            {/* Add variant button */}
            <button
              type="button"
              onClick={addVariant}
              className="mt-2 flex items-center gap-2 text-sm font-medium text-[var(--gold)]/70 hover:text-[var(--gold)] transition-colors duration-200 w-fit"
            >
              <PlusCircle size={16} strokeWidth={1.5} />
              <span className="uppercase tracking-widest text-xs">Agregar variante</span>
            </button>
          </div>
        </SectionCard>

        {/* ------------------------------------------------------------------ */}
        {/* Save action                                                          */}
        {/* ------------------------------------------------------------------ */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            disabled={isLoading}
            className="group flex items-center justify-center gap-3 px-10 py-4 bg-[var(--gold)] text-[var(--background)] font-heading font-bold text-sm tracking-[0.2em] uppercase hover:bg-[var(--gold-dark)] transition-all duration-300 glow-gold disabled:opacity-60 disabled:cursor-not-allowed min-w-[220px]"
          >
            {isLoading ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-[var(--background)]/40 border-t-[var(--background)] rounded-full animate-spin" />
                Guardando...
              </>
            ) : (
              <>
                <Save size={16} strokeWidth={2} className="group-hover:scale-110 transition-transform duration-200" />
                Guardar Producto
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  )
}
