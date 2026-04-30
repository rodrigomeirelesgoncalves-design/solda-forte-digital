import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Zap, Flame, Wrench, Layers, Cog, ShieldCheck } from "lucide-react";
import { WHATSAPP_URL, IMAGES } from "@/lib/site";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços de Soldagem Industrial — MIG/MAG, TIG e Eletrodo | Fusomax" },
      { name: "description", content: "Conheça os serviços da Fusomax: solda MIG/MAG, TIG, eletrodo, caldeiraria leve/média e terceirização de mão de obra especializada." },
      { property: "og:title", content: "Serviços de Soldagem — Fusomax" },
      { property: "og:description", content: "MIG/MAG, TIG, eletrodo, caldeiraria e terceirização de soldadores qualificados." },
      { property: "og:image", content: IMAGES.sparks },
    ],
  }),
  component: ServicosPage,
});

const services = [
  {
    icon: Zap,
    title: "Soldagem MIG/MAG",
    desc: "Alta produtividade para produção em série e manutenção industrial. Indicado para caldeiraria leve e média, estruturas metálicas e peças de aço carbono.",
    features: ["Produção em série", "Caldeiraria leve e média", "Estruturas metálicas"],
    img: IMAGES.sparks,
  },
  {
    icon: Flame,
    title: "Soldagem TIG",
    desc: "Acabamento de excelência e alta resistência mecânica. Ideal para inox, alumínio, projetos detalhados, ferramentaria e aplicações de precisão.",
    features: ["Inox e alumínio", "Acabamento premium", "Ferramentarias e moldes"],
    img: IMAGES.helmet,
  },
  {
    icon: Wrench,
    title: "Soldagem Eletrodo Revestido",
    desc: "Versatilidade para reparos pesados, manutenção em campo e estruturas que exigem alta penetração. Aplicação em diversos materiais e ambientes.",
    features: ["Manutenção em campo", "Reparos pesados", "Diversos materiais"],
    img: IMAGES.pipe,
  },
  {
    icon: Layers,
    title: "Caldeiraria Leve e Média",
    desc: "Fabricação e reparo de tanques, estruturas, suportes, plataformas e componentes industriais conforme projeto.",
    features: ["Tanques e reservatórios", "Plataformas industriais", "Suportes e bases"],
    img: IMAGES.metal,
  },
  {
    icon: Cog,
    title: "Manutenção Industrial",
    desc: "Reparos em máquinas, equipamentos, matrizes e dispositivos. Atendimento programado ou emergencial direto no seu chão de fábrica.",
    features: ["Reparo de matrizes", "Manutenção de máquinas", "Atendimento emergencial"],
    img: IMAGES.pipe2,
  },
  {
    icon: ShieldCheck,
    title: "Terceirização de Soldadores",
    desc: "Mão de obra qualificada por demanda, sem encargos trabalhistas. Profissionais experientes prontos para reforçar sua equipe.",
    features: ["Sem registro CLT", "Demanda pontual ou recorrente", "Profissionais certificados"],
    img: IMAGES.team,
  },
];

function ServicosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Serviços Técnicos"
        title="Soldagem que entrega resultado"
        desc="Catálogo completo de serviços de soldagem industrial executados por profissionais experientes — no seu local, com padrão técnico e segurança."
        img={IMAGES.sparks}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((s, i) => (
              <article
                key={s.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-smooth hover:border-primary/50 hover:-translate-y-1 shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={s.img} alt={s.title} className="h-full w-full object-cover transition-smooth group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-md bg-gradient-spark shadow-spark">
                    <s.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="absolute top-4 right-4 font-display text-5xl text-foreground/20">0{i + 1}</div>
                </div>
                <div className="flex-1 p-8">
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <ul className="mt-6 space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20 rounded-2xl border border-primary/30 bg-gradient-steel p-10 md:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl">Não encontrou o que precisa?</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Atendemos demandas customizadas. Conte seu desafio e nossa equipe técnica indica a melhor solução.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-gradient-spark px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-spark transition-smooth hover:scale-105"
            >
              Falar com Especialista <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function PageHeader({ eyebrow, title, desc, img }: { eyebrow: string; title: string; desc: string; img: string }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10">
        <img src={img} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 grain opacity-30" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">{eyebrow}</p>
        <h1 className="mt-4 text-5xl sm:text-6xl lg:text-7xl max-w-3xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{desc}</p>
      </div>
    </section>
  );
}
