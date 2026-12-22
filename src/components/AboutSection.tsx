import { ArrowUpRight, Handshake, Truck, Lightbulb, LockKeyhole, Trophy, MapPin } from "lucide-react"
import { Link } from "react-router-dom"

/** A trajetória do fundador é anterior à constituição da transportadora, em 2025. */
const milestones = [
  {
    label: "AS ORIGENS",
    title: "Uma trajetória que começou no setor bancário",
    text: "Foi no mercado financeiro que nosso fundador desenvolveu a visão de responsabilidade, organização e compromisso que marcaria sua atuação empresarial.",
  },
  {
    label: "REFERÊNCIA NO MERCADO LOTÉRICO",
    title: "Mais de 33 casas lotéricas administradas",
    text: "Com trabalho e visão estratégica, consolidou sua atuação no setor lotérico, chegando à gestão de mais de 33 unidades no Rio de Janeiro. Recebeu duas condecorações da Caixa Econômica Federal, com reconhecimento como maior empresário lotérico do Brasil.",
  },
  {
    label: "EXPANSÃO E DIVERSIFICAÇÃO",
    title: "Experiência em diferentes segmentos",
    text: "Ao longo de mais de 20 anos, ampliou seus negócios para farmácias, construção civil, incorporação imobiliária e serviços, construindo uma trajetória marcada por credibilidade, qualidade e capacidade de inovação.",
  },
  {
    label: "2025 · UM NOVO CAPÍTULO",
    title: "O nascimento da ZKX Transporte de Valores",
    text: "Da experiência de quem conhece as necessidades dos empresários e da percepção de uma oportunidade no mercado fluminense nasceu a ZKX Transporte de Valores e Segurança, com foco em eficiência, confiabilidade, tecnologia e atendimento próximo.",
  },
]

const pillars = [
  { icon: Handshake, title: "COMPROMISSO COM O CLIENTE", description: "Atendimento próximo, transparente e atento às necessidades de cada operação." },
  { icon: Truck, title: "EFICIÊNCIA OPERACIONAL", description: "Frota blindada, planejamento de rotas e processos organizados." },
  { icon: Lightbulb, title: "INOVAÇÃO CONSTANTE", description: "Aprimoramento contínuo das soluções para acompanhar as necessidades dos clientes." },
  { icon: LockKeyhole, title: "SEGURANÇA TOTAL", description: "Procedimentos rigorosos no recolhimento e transporte de valores." },
  { icon: Trophy, title: "INTEGRIDADE E CREDIBILIDADE", description: "Experiência empresarial e compromisso com a confiança conquistada junto aos clientes." },
]

export default function AboutSection() {
  return (
    <>
    <section id="sobre" className="relative isolate overflow-hidden bg-white py-16 md:py-24" aria-label="Sobre o Grupo ZKX e nossa trajetória">
      {/* Marca d'água original da ZKX, centralizada e acima da história */}
      <img src="/assets/logo/grupo_zkx.svg" alt="" aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[480px] sm:w-[680px] lg:w-[900px] max-w-none opacity-[0.10]" />
      <div className="container relative z-10 max-w-[1230px] mx-auto px-5 md:px-9">
        <div className="max-w-[1120px]">
          <span className="block uppercase text-[#1C5F1F] tracking-[.21em] text-[11px] font-bold">Sobre o Grupo ZKX</span>
          <span className="block w-14 h-[3px] bg-[#1C5F1F] mt-4" aria-hidden="true" />
          <h2 className="text-[#102d1c] text-[32px] sm:text-[40px] lg:text-[49px] tracking-tight leading-[1.16] font-bold mt-8 max-w-[1120px]">
            Uma história de empreendedorismo que deu origem a uma nova forma de atender.
          </h2>
          <p className="text-[#26392d] text-base md:text-[18px] leading-[1.75] mt-6 max-w-[1120px]">
            Com mais de <strong>20 anos de experiência empresarial</strong> em diferentes segmentos — loterias, farmácias, construção civil e serviços —, o Grupo ZKX construiu sua história com credibilidade, inovação e compromisso com a excelência.
          </p>
          <p className="text-[#26392d] text-base md:text-[18px] leading-[1.75] mt-3 max-w-[1120px]">
            A partir dessa base sólida, surgiu a <strong>ZKX Transporte de Valores e Segurança</strong>, fundada em 2025 para oferecer eficiência, confiabilidade e inovação em um setor essencial ao mercado do Rio de Janeiro.
          </p>
        </div>

        <div className="mt-10 md:mt-12 space-y-10 md:space-y-11 max-w-[1130px]">
          <article className="relative">
            <h3 className="text-[#142f1b] text-[25px] md:text-[32px] font-bold tracking-tight leading-tight border-l-[4px] border-[#1C5F1F] pl-5">Nossa História</h3>
            <div className="pl-0 md:pl-5 mt-4 space-y-3 text-[#26372c] text-base md:text-[17px] leading-[1.8]">
              <p>A trajetória do Grupo ZKX começou com a inspiração de seu fundador, que iniciou a vida profissional no setor bancário, onde desenvolveu um profundo entendimento sobre responsabilidade, compromisso e organização.</p>
              <p>Com trabalho e visão estratégica, tornou-se referência no setor lotérico, chegando a administrar mais de <strong>33 casas lotéricas</strong> no Rio de Janeiro. Sua trajetória recebeu duas condecorações da Caixa Econômica Federal, com reconhecimento como maior empresário lotérico do Brasil.</p>
              <p>Ao longo dos anos, o Grupo diversificou seus negócios, investindo em farmácias, construção civil, incorporação imobiliária e serviços, sempre valorizando qualidade, solidez e inovação.</p>
            </div>
          </article>

          <article className="relative">
            <h3 className="text-[#142f1b] text-[25px] md:text-[32px] font-bold tracking-tight leading-tight border-l-[4px] border-[#1C5F1F] pl-5">O nascimento da ZKX Transporte de Valores e Segurança</h3>
            <div className="pl-0 md:pl-5 mt-4 space-y-3 text-[#26372c] text-base md:text-[17px] leading-[1.8]">
              <p>A ZKX nasceu da união entre experiência empresarial e conhecimento das necessidades de quem movimenta valores. A percepção de uma oportunidade no mercado do Rio de Janeiro motivou a criação de uma transportadora com alto padrão de eficiência, confiabilidade e segurança.</p>
              <p>Assim surgiu a ZKX: com DNA empreendedor, visão estratégica e compromisso com a excelência, preparada para atender às demandas de um mercado exigente e em constante transformação.</p>
            </div>
          </article>
        </div>
        <Link to="/proposta" className="inline-flex items-center gap-2 text-[#1C5F1F] font-semibold text-sm mt-9 hover:underline">
          Converse com nossa equipe <ArrowUpRight className="w-4 h-4" aria-hidden="true"/>
        </Link>
      </div>
    </section>

    <section id="bases" className="bg-[#f7faf7] border-y border-[#e2eae3] py-14 md:py-20" aria-label="Nossas bases operacionais">
      <div className="container max-w-[1230px] mx-auto px-5 md:px-9">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-9 md:mb-11">
          <div className="max-w-[750px]">
            <span className="uppercase text-[#1C5F1F] text-[11px] tracking-[.21em] font-bold">Nossa estrutura</span>
            <h2 className="text-[#193727] text-[30px] md:text-[39px] font-semibold tracking-tight leading-tight mt-3">Presença estratégica no estado do Rio de Janeiro.</h2>
          </div>
          <p className="text-[#617266] text-sm md:text-base md:max-w-[295px] leading-relaxed">Bases que apoiam a organização das nossas operações e a proximidade com os clientes.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#ccd9ce]">
          {[
            { place: "Rio de Janeiro", detail: "Capital · Higienópolis" },
            { place: "Região dos Lagos", detail: "São Pedro da Aldeia" },
            { place: "Sul Fluminense", detail: "Volta Redonda" },
          ].map((base, index) => (
            <div key={base.place} className={`flex items-start gap-4 py-7 md:py-8 ${index > 0 ? "border-t md:border-t-0 md:border-l border-[#dce6de] md:pl-7" : ""}`}>
              <span className="w-11 h-11 flex items-center justify-center bg-[#e4eee6] text-[#1C5F1F] shrink-0 rounded-sm">
                <MapPin size={22} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[#1c3c2b] font-semibold text-lg md:text-xl">{base.place}</h3>
                <p className="text-[#66766a] mt-1 text-sm">{base.detail}</p>
                <span className="text-[#1C5F1F] text-[10px] tracking-[.14em] uppercase font-bold mt-3 block">Base ZKX</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="pilares" className="relative overflow-hidden bg-[#eef5ee] py-16 md:py-24" aria-label="Nossos pilares">
      <div className="absolute top-0 right-0 w-20 md:w-36 h-28 bg-[#1C5F1F] opacity-90 [clip-path:polygon(73%_0,100%_0,45%_100%,18%_100%)]" aria-hidden="true" />
      <div className="container max-w-[1240px] mx-auto px-5 md:px-9 relative">
        <div className="max-w-[780px] mb-10 md:mb-14">
          <div className="flex items-center gap-4">
            <span className="w-3 h-9 md:h-11 skew-x-[-24deg] bg-[#1C5F1F] shrink-0" aria-hidden="true" />
            <h2 className="text-[#142c1c] text-[32px] md:text-[46px] font-extrabold uppercase tracking-tight leading-tight">Nossos Pilares</h2>
          </div>
          <div className="w-20 h-[3px] bg-[#1C5F1F] mt-4 ml-10" aria-hidden="true" />
          <p className="mt-4 ml-0 md:ml-10 text-[#55685c] leading-relaxed text-base md:text-lg">
            Princípios que orientam nossa operação e fortalecem a segurança, a eficiência e a confiança em cada atendimento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-2.5">
          {pillars.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="flex flex-col bg-white border border-[#d4e1d4] rounded-2xl shadow-[0_5px_12px_rgba(13,56,24,.06)] hover:shadow-[0_15px_28px_rgba(13,56,24,.12)] transition-shadow px-5 lg:px-5 py-7 md:py-8 min-h-[295px]">
              <span className="text-[#1C5F1F] font-extrabold text-[21px] tracking-tight">0{index + 1}</span>
              <Icon className="mt-7 mb-6 w-12 h-12 text-[#1C5F1F]" strokeWidth={1.9} aria-hidden="true" />
              <h3 className="text-[#173a22] font-extrabold uppercase text-[14px] lg:text-[15px] leading-[1.3] min-h-[42px]">{title}</h3>
              <span className="w-9 h-[2px] bg-[#3e8b34] my-3.5" aria-hidden="true" />
              <p className="text-[#596b5f] text-[13px] leading-[1.55]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
