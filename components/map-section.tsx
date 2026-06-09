import { MapPin, Clock, Phone, Mail } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "Dirección",
    value: "Carrera 49C 110-16",
    sub: "Medellín 050001, Antioquia, Colombia",
  },
  {
    icon: Clock,
    label: "Horarios",
    value: "Lun – Sáb: 10:00 AM – 8:00 PM",
    sub: "Domingo: 12:00 PM – 6:00 PM",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+57 (4) 123 4567",
    sub: "Línea directa tienda",
  },
  {
    icon: Mail,
    label: "Correo",
    value: "hola@stfmedellin.co",
    sub: "Respondemos en 24 horas",
  },
]

export function MapSection() {
  return (
    <section className="w-full" aria-labelledby="map-section-title">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-[var(--gold)]/20">
        {/* Map placeholder */}
        <div className="relative min-h-[340px] lg:min-h-[480px] map-grid-bg overflow-hidden group">
          {/* Decorative corner marks */}
          <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[var(--gold)]/60" />
          <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[var(--gold)]/60" />
          <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[var(--gold)]/60" />
          <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[var(--gold)]/60" />

          {/* Overlay label */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2  text-center">
              <div className="ubicacion">
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d360.8131469530783!2d-75.55309365925847!3d6.300827320959522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1ses-419!2sco!4v1780707487394!5m2!1ses-419!2sco" width="430" height="370" loading="lazy" >
                </iframe>
              </div>
            </div>
            <div className="flex justify-center mt-103">
                <a
              href="https://maps.google.com/?q=Carrera+49C+110-16+Medellin+Antioquia+Colombia"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs justify-center  tracking-widest uppercase text-[var(--gold)]/70 hover:text-[var(--gold)] border border-[var(--gold)]/30 hover:border-[var(--gold)] px-10 py-3 transition-all duration-300 hover:glow-gold-sm">
              Ver en Google Maps
                </a>
              </div>
          </div>

        {/* Contact info */}
        <div className="bg-[#303030] p-8 lg:p-10 flex flex-col gap-6 justify-center">
          <div className="mb-2">
            <p className="font-heading text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-1">
              INFORMACIÓN
            </p>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-foreground tracking-tight text-balance">
              Encuéntranos en la Ciudad
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {contactInfo.map(({ icon: Icon, label, value, sub }) => (
              <div
                key={label}
                className="group flex gap-3 p-4 border border-[var(--gold)]/15 hover:border-[var(--gold)]/40 transition-all duration-300 hover:bg-[var(--gold)]/5"
              >
                <div className="flex-shrink-0 w-9 h-9 border border-[var(--gold)]/35 flex items-center justify-center group-hover:border-[var(--gold)] group-hover:glow-gold-sm transition-all duration-300">
                  <Icon size={16} className="text-[var(--gold)]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-foreground leading-relaxed">{value}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
