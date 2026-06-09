"use client"

import { useState, type FormEvent } from "react"
import { Send, CheckCircle } from "lucide-react"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // Simulate async submission
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <div className="bg-[#303030] border border-[var(--gold)]/20 p-8 md:p-10">
      {/* Corner accents */}
      <div className="relative">
        <span className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[var(--gold)]/50" />
        <span className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[var(--gold)]/50" />
        <span className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[var(--gold)]/50" />
        <span className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[var(--gold)]/50" />

        <div className="mb-7">
          <p className="font-heading text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-1">
            ESCRÍBENOS
          </p>
          <h3 className="font-heading font-bold text-2xl text-foreground tracking-tight">
            Formulario de Contacto
          </h3>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Déjanos tu mensaje y te responderemos en menos de 24 horas.
          </p>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-12 text-center">
            <CheckCircle size={48} className="text-[var(--gold)] glow-gold-sm" strokeWidth={1.5} />
            <p className="font-heading font-semibold text-xl text-foreground">¡Mensaje enviado!</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Gracias por contactarnos. Te responderemos pronto.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-2 text-xs uppercase tracking-widest text-[var(--gold)] hover:underline"
            >
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs uppercase tracking-widest text-muted-foreground"
                >
                  Nombre
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Tu nombre completo"
                  className="bg-[var(--background)] border border-[var(--gold)]/25 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors duration-200"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs uppercase tracking-widest text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                  className="bg-[var(--background)] border border-[var(--gold)]/25 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors duration-200"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-subject"
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                Asunto
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="¿En qué podemos ayudarte?"
                className="bg-[var(--background)] border border-[var(--gold)]/25 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs uppercase tracking-widest text-muted-foreground"
              >
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Escribe tu mensaje aquí..."
                className="bg-[var(--background)] border border-[var(--gold)]/25 text-foreground placeholder:text-muted-foreground/50 px-4 py-3 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors duration-200 resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative mt-1 flex items-center justify-center gap-3 w-full py-4 bg-[var(--gold)] text-[var(--background)] font-heading font-bold text-sm tracking-[0.2em] uppercase hover:bg-[var(--gold-dark)] transition-all duration-300 glow-gold disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-[var(--background)]/40 border-t-[var(--background)] rounded-full animate-spin" />
              ) : (
                <Send size={16} strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform duration-200" />
              )}
              {loading ? "Enviando..." : "Enviar Mensaje"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
