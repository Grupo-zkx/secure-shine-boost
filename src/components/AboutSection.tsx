import { Handshake, Truck, Lightbulb, ShieldCheck, Award } from "lucide-react"

const VERDE = "#1C5F1F"

const values = [
  {
    icon: Handshake,
    number: "01",
    title: "Compromisso com o cliente",
    description: "Atendimento próximo, transparente e focado nas necessidades de cada operação.",
  },
  {
    icon: Truck,
    number: "02",
    title: "Eficiência operacional",
    description: "Frota blindada, planejamento de rotas e processos bem definidos.",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Inovação constante",
    description: "Soluções inteligentes para acompanhar a evolução do setor.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Segurança operacional",
    description: "Recolhimento e transporte de valores com procedimentos rigorosos.",
  },
  {
    icon: Award,
    number: "05",
    title: "Integridade e credibilidade",
    description: "Respeito aos clientes, transparência e responsabilidade em cada operação.",
  },
]

const AboutSection = () => (
  <section id="sobre" className="pt-20 bg-white relative">
    <div className="container mx-auto px-4">
      {/* QUEBRA VISUAL */}
      <div
        className="w-16 md:w-24 h-1 mx-auto mb-8 rounded-full"
        style={{ background: VERDE }}
      />

      <div className="w-full px-6 md:px-12 lg:px-24 mb-20 relative">
        {/* Marca d'água visível apenas nos 3 blocos */}
        <img
          src="/assets/logo/grupo_zkx.svg"
          alt=""
          className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          aria-hidden="true"
          style={{ opacity: 0.06 }}
        />

        {/* Apresentação institucional e trajetória — informações distintas entre fundador e transportadora */}
        <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 mb-14">
          <div>
            <span className="font-bold text-xs tracking-[.18em] uppercase text-[#1C5F1F]">Quem somos</span>
            <h2 className="text-2xl lg:text-3xl font-bold uppercase mt-3 mb-5" style={{ color: VERDE }}>
              Sobre a ZKX
            </h2>
            <div className="text-[#5a666c] space-y-4 leading-relaxed text-base">
              <p>
                A <strong>ZKX Transporte de Valores e Segurança</strong>, fundada em 2025,
                é uma empresa especializada no recolhimento e transporte de numerário no
                Estado do Rio de Janeiro.
              </p>
              <p>
                Com mais de <strong>1.000 clientes atendidos</strong>, a ZKX trabalha com
                casas lotéricas, estabelecimentos comerciais, redes varejistas e
                operações de mobilidade urbana, sempre com foco em planejamento,
                pontualidade e atendimento próximo.
              </p>
              <p>
                Nossa atuação combina estrutura operacional, veículos blindados e
                conhecimento das necessidades de cada segmento.
              </p>
            </div>
          </div>
          <div>
            <span className="font-bold text-xs tracking-[.18em] uppercase text-[#1C5F1F]">Nossa trajetória</span>
            <h2 className="text-2xl lg:text-3xl font-bold uppercase mt-3 mb-5" style={{ color: VERDE }}>
              Experiência que impulsiona o futuro
            </h2>
            <div className="text-[#5a666c] space-y-4 leading-relaxed text-base">
              <p>
                A história empresarial do fundador da ZKX começou no setor
                bancário e ganhou destaque no mercado lotérico, com a
                administração de mais de <strong>33 casas lotéricas</strong> no Rio de Janeiro.
              </p>
              <p>
                Ao longo de mais de duas décadas de trajetória empresarial,
                acumulou experiência também em farmácias, construção civil
                e outros negócios, desenvolvendo uma visão abrangente de gestão e operações.
              </p>
              <p>
                Essa vivência deu origem à ZKX Transporte de Valores e Segurança,
                que iniciou suas atividades em 2025 e vem ampliando sua presença no mercado fluminense.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pilares: cartões institucionais, cores e ícones padronizados */}
      <div className="relative -mx-4 px-4 py-16 md:py-20 bg-[#f5f8f5] border-t border-[#e5ece5]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-11 md:mb-14">
            <span className="block text-[#1C5F1F] font-bold tracking-[.2em] text-xs uppercase mb-3">Nossos valores</span>
            <h3 className="text-3xl md:text-4xl font-black text-[#153126] uppercase">
              Os pilares que nos movem
            </h3>
            <div className="w-16 h-1 rounded bg-[#1C5F1F] mx-auto mt-5 mb-5" aria-hidden="true" />
            <p className="text-[#64746b] leading-relaxed text-base">
              Princípios que orientam cada coleta, cada parceria e cada compromisso assumido pela ZKX.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {values.map(({ icon: Icon, number, title, description }) => (
              <article
                key={title}
                className="relative group bg-white rounded-xl border border-[#dfebdf] shadow-[0_8px_26px_rgba(15,55,33,.045)] hover:shadow-[0_18px_42px_rgba(15,55,33,.10)] hover:-translate-y-1 transition-all duration-300 px-6 py-8 flex flex-col text-left min-h-[265px] overflow-hidden"
              >
                <span className="absolute top-5 right-5 text-[#b9cbb9] font-extrabold text-xs tracking-wide">{number}</span>
                <div className="w-14 h-14 rounded-xl bg-[#e9f1e9] flex items-center justify-center mb-7">
                  <Icon className="w-7 h-7 text-[#1C5F1F]" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h4 className="text-[#1C5F1F] text-base font-extrabold uppercase leading-snug mb-3 min-h-[42px]">
                  {title}
                </h4>
                <p className="text-[#586b60] text-sm leading-relaxed">{description}</p>
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1C5F1F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default AboutSection
