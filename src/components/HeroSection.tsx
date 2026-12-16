import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "/assets/hero-frota.jpg",
    eyebrow: "TRANSPORTE DE VALORES",
    title: "SEGURANÇA QUE MOVIMENTA GRANDES OPERAÇÕES.",
    description: "Atendimento a redes comerciais e operações de mobilidade urbana no Rio de Janeiro.",
  },
  {
    image: "https://raw.githubusercontent.com/Grupo-zkx/secure-shine-boost/main/public/assets/lotobel-banner.jpg",
    eyebrow: "ESPECIALISTAS NO SETOR LOTÉRICO",
    title: "QUEM ENTENDE DE LOTÉRICA, ESCOLHE A ZKX.",
    description: "Experiência no segmento lotérico, coletas programadas e transporte de valores com pontualidade.",
  },
  {
    image: "/assets/carroussel/supermercado.jpg",
    eyebrow: "PRESENÇA E CONFIANÇA",
    title: "MAIS DE 1.000 CLIENTES ATENDIDOS.",
    description: "Soluções para lotéricas, supermercados, varejo e grandes operações.",
  },
]

export default function HeroSection() {
  const [active, setActive] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const handleChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener("change", handleChange)
    return () => query.removeEventListener("change", handleChange)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const interval = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500)
    return () => window.clearInterval(interval)
  }, [reducedMotion])

  const move = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length)

  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#08142d]" aria-label="Destaques ZKX">
      <div className="relative min-h-[590px] md:min-h-[690px]">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ${active === index ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"}`}
            aria-hidden={active !== index}
          >
            <img
              src={slide.image}
              onError={(event) => { if (index === 1 && !event.currentTarget.src.endsWith("/assets/carroussel/loterica.jpg")) event.currentTarget.src = "/assets/carroussel/loterica.jpg" }}
              alt={slide.eyebrow}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: index === 0 ? "center" : "center" }}
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07162f]/95 via-[#07162f]/70 to-[#07162f]/20" />
            <div className="relative z-10 container mx-auto px-6 md:px-12 min-h-[590px] md:min-h-[690px] flex items-center">
              <div className="max-w-[750px] pt-8 pb-20">
                <span className="inline-block text-[#a3dfb4] text-xs md:text-sm font-bold tracking-[.22em] uppercase mb-6">{slide.eyebrow}</span>
                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[1.07] tracking-tight">{slide.title}</h1>
                <p className="text-white/90 text-base md:text-xl mt-6 max-w-[600px] leading-relaxed">{slide.description}</p>
                <a href="/proposta" className="inline-flex mt-8 rounded-md bg-[#237E45] hover:bg-[#1a6536] transition-colors text-white font-bold uppercase tracking-wide px-7 py-4 text-sm">Solicitar proposta</a>
              </div>
            </div>
          </div>
        ))}
        <button type="button" onClick={() => move(-1)} aria-label="Banner anterior" className="absolute z-20 bottom-6 left-6 md:top-1/2 md:bottom-auto md:left-4 -translate-y-0 md:-translate-y-1/2 rounded-full p-2.5 bg-white/15 hover:bg-white/30 text-white"><ChevronLeft size={24}/></button>
        <button type="button" onClick={() => move(1)} aria-label="Próximo banner" className="absolute z-20 bottom-6 right-6 md:top-1/2 md:bottom-auto md:right-4 -translate-y-0 md:-translate-y-1/2 rounded-full p-2.5 bg-white/15 hover:bg-white/30 text-white"><ChevronRight size={24}/></button>
        <div className="absolute z-20 bottom-8 inset-x-0 flex justify-center gap-3" aria-label="Selecionar banner">
          {slides.map((slide, index) => (
            <button key={slide.title} type="button" onClick={() => setActive(index)} aria-label={`Mostrar banner ${index + 1}`} aria-current={index === active ? "true" : undefined} className={`h-2.5 rounded-full transition-all ${index === active ? "w-9 bg-[#48ad6c]" : "w-2.5 bg-white/60"}`}/>
          ))}
        </div>
      </div>
    </section>
  )
}
