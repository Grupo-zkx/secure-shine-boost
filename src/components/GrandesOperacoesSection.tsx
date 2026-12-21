import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

/** Setores que podem demandar transporte de valores. Imagens representativas, não registros de contratos. */
const sectors = [
  { title: "Casas lotéricas", description: "Coletas ajustadas à rotina do setor lotérico.", image: "/assets/carroussel/loterica.jpg" },
  { title: "Supermercados", description: "Recolhimento planejado para o varejo alimentar.", image: "/assets/carroussel/supermercado.jpg" },
  { title: "Postos de combustíveis", description: "Transporte de numerário com programação de coletas.", image: "/assets/carroussel/rede_combustivel.jpg" },
  { title: "Trens e ferrovias", description: "Operações de valores em sistemas ferroviários.", image: "https://commons.wikimedia.org/wiki/Special:FilePath/SuperVia_Serie_3000_Fase_III_-_Central_do_Brasil_02.jpg?width=960" },
  { title: "BRT e transporte urbano", description: "Atendimento a operações de transporte coletivo.", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Marcopolo_Viale_Express_da_Mobi-Rio_parado_no_Terminal_Gentileza_no_Caju%2C_bairro_do_Rio_de_Janeiro.jpg?width=960" },
  { title: "Metrô", description: "Soluções para a rotina de estações e linhas metroviárias.", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Metro_train_at_an_underground_platform%2C_Rio_de_Janeiro.jpg?width=960" },
  { title: "Farmácias e drogarias", description: "Coletas para lojas e redes do setor farmacêutico.", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Drogarias_Pacheco_em_Copacabana.jpg?width=960" },
  { title: "Lojas e redes comerciais", description: "Atendimento a unidades e redes com diferentes necessidades.", image: "/assets/carroussel/varejo.jpg" },
  { title: "Padarias e comércio local", description: "Planejamento de recolhimentos conforme a rotina de cada negócio.", image: "/assets/carroussel/supermercado.jpg" },
]

export default function GrandesOperacoesSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const visibleCards = () => {
    if (typeof window === "undefined") return 3
    return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1
  }

  const goTo = useCallback((index: number) => {
    const track = trackRef.current
    if (!track) return
    const cards = track.querySelectorAll<HTMLElement>("[data-sector-card]")
    const maxStart = Math.max(0, sectors.length - visibleCards())
    const target = Math.max(0, Math.min(index, maxStart))
    track.scrollTo({ left: cards[target]?.offsetLeft ?? 0, behavior: reducedMotion ? "instant" : "smooth" })
    setActive(target)
  }, [reducedMotion])

  const next = useCallback(() => {
    const maxStart = Math.max(0, sectors.length - visibleCards())
    goTo(active >= maxStart ? 0 : active + 1)
  }, [active, goTo])

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(motion.matches)
    const onMotion = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    motion.addEventListener("change", onMotion)
    return () => motion.removeEventListener("change", onMotion)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion || typeof document === "undefined" || document.hidden) return
    const timer = window.setInterval(next, 4500)
    return () => window.clearInterval(timer)
  }, [next, paused, reducedMotion])

  useEffect(() => {
    const onResize = () => goTo(Math.min(active, sectors.length - visibleCards()))
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [active, goTo])

  return (
    <section id="atuacao" className="bg-white py-16 md:py-24" aria-label="Nossa atuação">
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9">

        <div className="relative overflow-hidden rounded-2xl bg-[#1C5F1F] shadow-[0_18px_55px_rgba(28,95,31,.18)] mb-14 md:mb-16">
          <div className="absolute -top-24 right-[-95px] h-[280px] w-[280px] rounded-full border-[55px] border-white/5 pointer-events-none" aria-hidden="true"/>
          <div className="absolute -bottom-20 left-[17%] h-[210px] w-[210px] rounded-full border-[40px] border-white/5 pointer-events-none" aria-hidden="true"/>
          <div className="relative px-6 py-9 md:px-12 md:py-11">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/20 pb-7 mb-8">
              <div>
                <span className="block text-white/75 uppercase tracking-[.22em] text-[10px] md:text-xs font-bold">A dimensão da nossa operação</span>
                <h3 className="text-white text-2xl md:text-3xl font-semibold tracking-tight mt-2">Confiança construída em cada atendimento.</h3>
              </div>
              <span className="text-white/85 text-sm leading-relaxed md:max-w-[260px]">A estrutura da ZKX e a experiência empresarial de quem conhece o mercado.</span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-9 gap-x-4">
              {[
                {value:"1.000+",label:"Clientes atendidos"},
                {value:"9",label:"Setores apresentados"},
                {value:"20+",label:"Anos de trajetória do fundador"},
                {value:"RJ",label:"Atuação no Rio de Janeiro"},
              ].map((item,index)=>(
                <div key={item.label} className={`relative ${index > 0 ? "lg:border-l lg:border-white/20 lg:pl-7" : ""}`}>
                  <strong className="block text-white text-[38px] sm:text-[44px] md:text-[50px] leading-none font-semibold tracking-tight">{item.value}</strong>
                  <span className="block text-white/85 uppercase text-[10px] sm:text-[11px] tracking-[.12em] font-semibold mt-3 leading-snug">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <span className="text-[#1C5F1F] text-[11px] font-bold tracking-[.22em] uppercase">Segmentos de atendimento</span>
            <h2 className="text-[#173421] text-[32px] md:text-[46px] font-bold tracking-tight mt-3 leading-tight">Nossa atuação</h2>
            <p className="text-[#617369] text-base md:text-lg mt-3 max-w-[650px]">
              Do comércio à mobilidade urbana, soluções de transporte de valores para diferentes rotinas e necessidades.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button type="button" aria-label="Voltar setores" onClick={() => goTo(active <= 0 ? sectors.length - visibleCards() : active - 1)}
              className="w-11 h-11 rounded-full border border-[#cbd8cd] flex items-center justify-center text-[#1C5F1F] hover:bg-[#edf5ed] transition-colors">
              <ChevronLeft size={21} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Próximos setores" onClick={next}
              className="w-11 h-11 rounded-full border border-[#cbd8cd] flex items-center justify-center text-[#1C5F1F] hover:bg-[#edf5ed] transition-colors">
              <ChevronRight size={21} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false) }}>
          <div ref={trackRef} className="relative flex overflow-x-auto gap-4 md:gap-5 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="region" aria-roledescription="carrossel" aria-label="Setores atendidos pela ZKX">
            {sectors.map((sector) => (
              <article key={sector.title} data-sector-card
                className="snap-start shrink-0 w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2.5rem)/3)] overflow-hidden rounded-lg border border-[#e2e9e3] bg-[#f8faf8]">
                <div className="h-[225px] sm:h-[245px] md:h-[265px] overflow-hidden bg-[#e2eae3]">
                  <img src={sector.image} alt={`Imagem ilustrativa: ${sector.title}`} loading="lazy"
                    onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/assets/carroussel/corporativo.jpg" }}
                    className="h-full w-full object-cover" />
                </div>
                <div className="p-5 md:p-6 min-h-[134px]">
                  <div className="w-8 h-[3px] bg-[#1C5F1F] mb-3" aria-hidden="true" />
                  <h3 className="text-[#1b3825] text-lg font-bold">{sector.title}</h3>
                  <p className="mt-2 text-[#627266] leading-relaxed text-sm">{sector.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 mt-7" aria-label="Navegar pelos setores">
            {sectors.map((sector, index) => (
              <button key={sector.title} type="button" onClick={() => goTo(index)}
                aria-label={`Mostrar setor ${sector.title}`} aria-current={active === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${index === active ? "w-7 bg-[#1C5F1F]" : "w-2 bg-[#bccfc0] hover:bg-[#7da287]"}`} />
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mt-8">
          <span className="text-[#829087] text-xs">Imagens ilustrativas dos segmentos. A disponibilidade de atendimento depende da operação.</span>
          <Link to="/solucoes" className="inline-flex items-center gap-2 text-[#1C5F1F] font-semibold text-sm hover:underline">
            Conheça nossas soluções <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
