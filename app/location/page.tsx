import { Navbar } from "@/components/navbar"
import { MapSection } from "@/components/map-section"
import { WhatsappButton } from "@/components/whatsapp-button"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-20 md:pt-24">
        {/* Hero title */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          {/* Top decorative line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-[var(--gold)]/30" />

          <p className="font-heading text-xs tracking-[0.4em] uppercase text-[var(--gold)] mb-4">
            Ubicación &amp; Contacto
          </p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight text-balance leading-none uppercase">
            Visita Nuestra{" "}
            <span className="text-[var(--gold)] text-glow-gold">Base</span>
            <br />
            en Medellín
          </h1>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto text-pretty">
            Estamos ubicados en Medellín. Ven a conocer nuestra colección en persona
            o contáctanos por cualquiera de nuestros canales.
          </p>

          {/* Iconic phrase */}
          <p className="mt-5 font-heading text-sm md:text-base tracking-[0.25em] uppercase text-[var(--gold)]/40 italic">
            Un día más en STF Medellín
          </p>

          {/* Decorative bottom line */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className="flex-1 max-w-[100px] h-px bg-[var(--gold)]/25" />
            <span className="w-2 h-2 border border-[var(--gold)]/50 rotate-45 flex-shrink-0" />
            <span className="flex-1 max-w-[100px] h-px bg-[var(--gold)]/25" />
          </div>
        </section>

        {/* Map + contact info */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <MapSection />
        </section>

        {/* WhatsApp CTA */}
        <section
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          aria-label="Contacto por WhatsApp"
        >
          <WhatsappButton />
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-[var(--gold)]/15 mb-10" />
        </div>

        {/* Contact form */}
        <section
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
          aria-labelledby="contact-form-heading"
        >
          <ContactForm />
        </section>
      </main>

      {/* Closing brand tagline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center gap-3">
        <div className="flex items-center gap-4 w-full max-w-xs">
          <span className="flex-1 h-px bg-[var(--gold)]/15" />
          <span className="w-1.5 h-1.5 bg-[var(--gold)]/30 rotate-45 flex-shrink-0" />
          <span className="flex-1 h-px bg-[var(--gold)]/15" />
        </div>
        <p className="font-heading text-xs md:text-sm tracking-[0.35em] uppercase text-muted-foreground/50 italic text-center">
          Un día más en STF Medellín
        </p>
        <div className="flex items-center gap-4 w-full max-w-xs">
          <span className="flex-1 h-px bg-[var(--gold)]/15" />
          <span className="w-1.5 h-1.5 bg-[var(--gold)]/30 rotate-45 flex-shrink-0" />
          <span className="flex-1 h-px bg-[var(--gold)]/15" />
        </div>
      </div>

      <Footer />
    </div>
  )
}
