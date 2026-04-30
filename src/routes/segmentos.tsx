import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Factory, Building2, Cog, Wrench, Hammer, Truck } from "lucide-react";
import { WHATSAPP_URL, IMAGES } from "@/lib/site";
import { PageHeader } from "./servicos";

export const Route = createFileRoute("/segmentos")({
  head: () => ({
    meta: [
      { title: "Segmentos Atendidos — Soldagem para Indústria, Construção e Ferramentaria | Fusomax" },
      { name: "description", content: "Atendemos indústrias, oficinas mecânicas, construtoras, galpões, ferramentarias e comércios com soldagem no local em São Paulo." },
      { property: "og:title", content: "Segmentos atendidos pela Fusomax" },
      { property: "og:description", content: "Indústria, construção, ferramentaria e mais — soldagem técnica no seu local." },
      { property: "og:image", content: IMAGES.metal },
    ],
  }),
  component: SegmentosPage,
});

const segments = [
  { icon: Factory, title: "Indústrias", desc: "Manutenção de máquinas, estruturas, suportes e peças de produção. Atendimento programado ou emergencial.", img: IMAGES.sparks },
  { icon: Wrench, title: "Oficinas Mecânicas", desc: "Reparos em chassis, estruturas e peças metálicas com qualidade técnica e prazo enxuto.", img: IMAGES.helmet },
  { icon: Building2, title: "Construtoras e Galpões", desc: "Reforços, adaptações e reparos em estruturas metálicas, vigas, pilares e plataformas.", img: IMAGES.metal },
  { icon: Cog, title: "Ferramentarias", desc: "Solda técnica de precisão para matrizes, dispositivos, moldes e componentes industriais.", img: IMAGES.workshop },
  { icon: Hammer, title: "Comércios e Serviços", desc: "Reparos em portões, grades, plataformas, escadas, corrimãos e estruturas comerciais.", img: IMAGES.industrial },
  { icon: Truck, title: "Transporte e Logística", desc: "Soldagem em carrocerias, baús, caçambas, reboques e equipamentos de transporte.", img: IMAGES.pipe2 },
];

function SegmentosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Segmentos atendidos"
        title="Onde a Fusomax atua"
        desc="Atendemos empresas, comércios e operações industriais que precisam de soldagem com agilidade e qualidade técnica — no seu local."
        img={IMAGES.metal}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {segments.map((s) => (
              <article key={s.title} className="group relative overflow-hidden rounded-xl border border-border bg-card transition-smooth hover:border-primary/50">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.img} alt={s.title} className="h-full w-full object-cover transition-smooth group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20 grid gap-8 lg:grid-cols-2 items-center rounded-2xl border border-border bg-gradient-steel p-10 md:p-14">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Cobertura</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">Atendimento em toda a Grande São Paulo</h2>
              <p className="mt-5 text-muted-foreground">
                Nossa equipe se desloca até sua empresa em capital, ABC e cidades vizinhas.
                Atendimento programado ou emergencial — basta chamar.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-gradient-spark px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-spark transition-smooth hover:scale-105"
              >
                Solicitar Orçamento <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["São Paulo", "ABC Paulista", "Guarulhos", "Osasco", "Barueri", "Cotia", "Embu", "Taboão"].map((c) => (
                <div key={c} className="rounded-md border border-border bg-card/50 px-4 py-3 text-sm font-medium text-center">
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
