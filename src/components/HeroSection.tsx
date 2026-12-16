import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "/assets/hero-frota.jpg",
    eyebrow: "TRANSPORTE DE VALORES",
    title: "SEGURANÇA QUE MOVIMENTA GRANDES OPERAÇÕES.",
    description: "Atendimento seguro e pontual para empresas de diferentes segmentos no Rio de Janeiro.",
  },
  {
    image: "https://raw.githubusercontent.com/Grupo-zkx/secure-shine-boost/main/public/assets/lotobel-banner.jpg",
    eyebrow: "ESPECIALISTAS EM LOTÉRICAS",
    title: "QUEM ENTENDE DE LOTÉRICA, ESCOLHE A ZKX.",
    description: "Experiência e compromisso no recolhimento de valores das casas lotéricas.",
  },
  {
    eyebrow: "SOLUÇÕES PARA DIFERENTES SETORES",
    title: "MAIS DE 1.000 CLIENTES ATENDIDOS.",
    description: "Postos, mercados, trens, metrô e grandes operações comerciais.",
  },
]

const sectors = [
  { name: "POSTOS", src: "/assets/carroussel/rede_combustivel.jpg" },
  { name: "MERCADOS", src: "/assets/carroussel/supermercado.jpg" },
  { name: "TRENS", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Estação_Corte_8_-_Trem_Serie_3000.jpg" },
  { name: "METRÔ", src: "https://www.gov.br/mdr/pt-br/noticias/metro-do-rio-de-janeiro-e-autorizado-pelo-governo-federal-a-captar-r-1-2-bilhao-no-mercado-com-incentivos-fiscais-para-investidores/metro_rio_de_janeiro.jpg" },
]

export default function HeroSection() {
  const [active, setActive] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const change = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener("change", change)
    return () => query.removeEventListener("change", change)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 7000)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const move = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length)

  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#08142d]" aria-label="Destaques ZKX">
      <div className="relative min-h-[520px] md:min-h-[650px]">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ${active === index ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"}`}
            aria-hidden={active !== index}
          >
            {index === 2 ? (
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[3px] bg-[#08142d]">
                {sectors.map((sector) => (
                  <div key={sector.name} className="relative overflow-hidden">
                    <img src={sector.src} alt={`Operação: ${sector.name}`} className="absolute inset-0 w-full h-full object-cover object-center" loading="lazy" />
                    <span className="absolute right-3 bottom-3 rounded bg-[#07162f]/65 px-2.5 py-1 text-[10px] sm:text-xs tracking-[.13em] font-bold text-white">{sector.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <img
                src={slide.image}
                alt={index === 0 ? "Frota de carros-fortes ZKX na sede" : "Carro-forte ZKX na lotérica Lotobel"}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading={index === 0 ? "eager" : "lazy"}
                onError={(event) => { if (index === 1 && !event.currentTarget.src.endsWith("/assets/carroussel/loterica.jpg")) event.currentTarget.src = "/assets/carroussel/loterica.jpg" }}
              />
            )}
            {/* Sombra somente no lado esquerdo para preservar os veículos e as fotos. */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(6,18,40,.73) 0%,rgba(6,18,40,.34) 30%,rgba(6,18,40,.07) 57%,transparent 83%)" }} />
            <div className="relative z-10 container mx-auto px-5 sm:px-8 md:px-12 min-h-[520px] md:min-h-[650px] flex items-start">
              <div className="max-w-[385px] md:max-w-[440px] pt-10 md:pt-14 pb-20">
                <span className="inline-block text-[#b6e9c6] text-[10px] md:text-[11px] font-bold tracking-[.19em] uppercase mb-3">{slide.eyebrow}</span>
                <h1 className="text-white text-xl sm:text-2xl md:text-[28px] font-extrabold uppercase leading-[1.13] tracking-tight" style={{ textShadow: "0 2px 9px rgba(0,0,0,.5)" }}>{slide.title}</h1>
                <p className="text-white/95 text-xs md:text-sm mt-3 max-w-[340px] leading-relaxed" style={{ textShadow: "0 2px 8px rgba(0,0,0,.6)" }}>{slide.description}</p>
                <a href="/proposta" className="inline-flex mt-5 rounded bg-[#237E45] hover:bg-[#1a6536] transition-colors text-white font-bold uppercase tracking-wide px-4 py-2.5 text-[11px]">Solicitar proposta</a>
              </div>
            </div>
          </div>
        ))}
        <button type="button" onClick={() => move(-1)} aria-label="Banner anterior" className="absolute z-20 bottom-6 left-5 md:top-1/2 md:bottom-auto md:left-4 md:-translate-y-1/2 rounded-full p-2.5 bg-[#07162f]/40 hover:bg-[#07162f]/70 text-white"><ChevronLeft size={22} /></button>
        <button type="button" onClick={() => move(1)} aria-label="Próximo banner" className="absolute z-20 bottom-6 right-5 md:top-1/2 md:bottom-auto md:right-4 md:-translate-y-1/2 rounded-full p-2.5 bg-[#07162f]/40 hover:bg-[#07162f]/70 text-white"><ChevronRight size={22} /></button>
        <div className="absolute z-20 bottom-8 inset-x-0 flex justify-center gap-3" aria-label="Selecionar banner">
          {slides.map((slide, index) => (
            <button key={slide.title} type="button" onClick={() => setActive(index)} aria-label={`Mostrar banner ${index + 1}`} aria-current={index === active ? "true" : undefined} className={`h-2 rounded-full transition-all ${index === active ? "w-8 bg-[#48ad6c]" : "w-2 bg-white/70"}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
