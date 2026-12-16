const VERDE = "#237E45"

const values = [
  {
    img: "/assets/about-icons/compromisso-cliente.png",
    title: "Compromisso com o cliente",
    description:
      "Atendimento próximo, transparente e focado nas necessidades de cada cliente.",
  },
  {
    img: "/assets/about-icons/eficiencia-operacional.png",
    title: "Eficiência operacional",
    description: "Frota blindada, planejamento de rotas e processos ágeis.",
  },
  {
    img: "/assets/about-icons/inovacao-constante.png",
    title: "Inovação constante",
    description: "Soluções inteligentes para um setor em transformação.",
  },
  {
    img: "/assets/about-icons/seguranca-total.png",
    title: "Segurança operacional",
    description:
      "Transporte e recolhimento de valores com procedimentos rigorosos.",
  },
  {
    img: "/assets/about-icons/integridade-credibilidade.png",
    title: "Integridade e credibilidade",
    description:
      "Atuação transparente, respeito aos clientes e compromisso com cada operação.",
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
            <span className="font-bold text-xs tracking-[.18em] uppercase text-[#237E45]">Quem somos</span>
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
            <span className="font-bold text-xs tracking-[.18em] uppercase text-[#237E45]">Nossa trajetória</span>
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

      {/* Nossos Pilares (fora da marca d’água) */}
      <div className="w-full px-6 md:px-12 lg:px-24 mb-20 text-center">
        <h3
          className="text-2xl lg:text-3xl font-bold text-center uppercase mb-10"
          style={{ color: VERDE }}
        >
          Nossos Pilares
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10 mt-6 justify-items-center">
          {values.map(({ img, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center px-4 max-w-xs"
            >
              <img
                src={img}
                width={64}
                height={64}
                loading="lazy"
                className="w-16 h-16 object-contain mb-4"
                alt=""
                aria-hidden="true"
              />
              <h4
                className="text-lg font-bold mb-2 uppercase"
                style={{ color: VERDE }}
              >
                {title}
              </h4>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#3d5a48", fontWeight: 400 }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default AboutSection
