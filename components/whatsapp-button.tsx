import { MessageCircle } from "lucide-react"

export function WhatsappButton() {
  const url =
    "https://wa.me/573218740929?text=" +
    encodeURIComponent("¡Hola STF Medellín! Me gustaría más información sobre sus productos.")

  return (
    <div className="flex flex-col items-center gap-4 py-10 px-4">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Atención inmediata
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chatear por WhatsApp con STF Medellín"
        className="group relative flex items-center gap-4 px-10 py-5 bg-[#25D366]/10 border-2 border-[#25D366]/60 hover:border-[#25D366] text-[#25D366] font-heading font-bold text-lg md:text-xl tracking-widest uppercase transition-all duration-300 hover:bg-[#25D366]/20 glow-green"
      >
        {/* Decorative corner */}
        <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#25D366] opacity-80" />
        <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#25D366] opacity-80" />

        <MessageCircle
          size={28}
          className="group-hover:scale-110 transition-transform duration-200 flex-shrink-0"
          strokeWidth={1.5}
        />
        Chatear por WhatsApp
      </a>
      <p className="text-xs text-muted-foreground tracking-wide">
        Respuesta en minutos • Lun–Sáb 10AM–8PM
      </p>
    </div>
  )
}
