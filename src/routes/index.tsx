import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Wrench, Zap, Clock4, MapPin, CheckCircle2, Star, Flame } from "lucide-react";
import { WHATSAPP_URL, IMAGES } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fusomax Soldas — Soldagem Industrial no Local | São Paulo" },
      { name: "description", content: "Soldagem industrial no local em SP. MIG/MAG, TIG e eletrodo para indústrias, oficinas e construtoras. Solicite orçamento via WhatsApp." },
      { property: "og:title", content: "Fusomax Soldas — Soldagem Industrial no Local" },
      { property: "og:description", content: "Soldadores qualificados direto na sua empresa, com agilidade e padrão técnico." },
      { property: "og:image", content: IMAGES.heroWelder },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Zap, title: "Solda MIG/MAG", desc: "Produção e manutenção industrial, caldeiraria leve e média com alta produtividade." },
  { icon: Flame, title: "Solda TIG", desc: "Acabamento de precisão para projetos especiais, inox e materiais delicados." },
  { icon: Wrench, title: "Solda Eletrodo", desc: "Soluções com eletrodo revestido para reparos pesados e estruturas." },
];

const differentials = [
  { icon: MapPin, title: "Atendimento no Local", desc: "Vamos até sua empresa, obra ou oficina." },
  { icon: ShieldCheck, title: "Equipe Certificada", desc: "Soldadores experientes e EPIs completos." },
  { icon: Clock4, title: "Resposta em 24h", desc: "Orçamento rápido e início ágil dos serviços." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={IMAGES.heroWelder} alt="Soldador trabalhando com faíscas" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 grain opacity-30" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-28 md:py-40 lg:py-52">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Atendendo a Grande São Paulo
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl">
              Soldagem industrial <br />
              <span className="text-gradient-spark">no local.</span> Sem improviso.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Soldadores especializados direto na sua empresa, obra ou oficina.
              MIG/MAG, TIG e eletrodo com padrão técnico, segurança e prazo cumprido.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-md bg-gradient-spark px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-spark transition-smooth hover:scale-105"
              >
                Orçamento via WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                to="/servicos"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground backdrop-blur transition-smooth hover:bg-secondary"
              >
                Ver serviços
              </Link>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl">
              {[
                { v: "+10", l: "Anos de mercado" },
                { v: "500+", l: "Empresas atendidas" },
                { v: "24h", l: "Resposta média" },
              ].map((s) => (
                <div key={s.l} className="border-l-2 border-primary pl-4">
                  <div className="font-display text-3xl text-foreground">{s.v}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8 md:grid-cols-3">
          {differentials.map((d) => (
            <div key={d.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <d.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg">{d.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Nossos Serviços</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Soluções completas em soldagem</h2>
            </div>
            <Link to="/servicos" className="text-sm font-semibold text-primary inline-flex items-center gap-2 hover:gap-3 transition-all">
              Ver todos os serviços <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 shadow-card transition-smooth hover:border-primary/50 hover:-translate-y-1"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 transition-smooth group-hover:bg-primary/10 group-hover:scale-125" />
                <div className="relative">
                  <div className="font-display text-7xl text-primary/20">0{i + 1}</div>
                  <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-md bg-gradient-spark shadow-spark">
                    <s.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="mt-6 text-2xl">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE — CTA visual */}
      <section className="py-24 bg-gradient-steel">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 blur-2xl -z-10" />
            <img
              src={IMAGES.workshop}
              alt="Oficina de soldagem industrial"
              className="rounded-xl shadow-card object-cover w-full aspect-[4/5]"
            />
            <div className="absolute bottom-6 left-6 rounded-lg bg-background/90 backdrop-blur px-5 py-4 border border-border">
              <div className="font-display text-3xl text-gradient-spark">+10 anos</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">de tradição em soldagem</div>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Sobre a Fusomax</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Tradição técnica forjada na prática</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Somos especialistas em soldagem industrial atendendo indústrias, ferramentarias,
              construtoras e oficinas. Nossa terceirização de mão de obra qualificada elimina burocracia
              e entrega resultado: soldadores prontos para atuar no seu local, com a qualidade que sua
              operação exige.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Sem custos com registro ou encargos trabalhistas",
                "Profissionais com experiência e EPIs completos",
                "Atendimento sob demanda — pontual ou recorrente",
                "Acabamento técnico e segurança em primeiro lugar",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/sobre"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
            >
              Conheça a Fusomax <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SEGMENTOS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Segmentos</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Quem confia no nosso serviço</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { img: IMAGES.sparks, title: "Indústrias e Oficinas", desc: "Manutenção de máquinas, estruturas, suportes e peças industriais." },
              { img: IMAGES.metal, title: "Construtoras e Galpões", desc: "Reforços e reparos em estruturas metálicas, portões, grades e plataformas." },
              { img: IMAGES.helmet, title: "Ferramentarias", desc: "Solda técnica para matrizes, dispositivos e componentes de precisão." },
            ].map((seg) => (
              <article key={seg.title} className="group overflow-hidden rounded-xl border border-border bg-card transition-smooth hover:border-primary/50">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={seg.img} alt={seg.title} className="h-full w-full object-cover transition-smooth group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl">{seg.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{seg.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTO */}
      <section className="py-24 bg-card/40 border-y border-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-primary text-primary" />
            ))}
          </div>
          <blockquote className="font-display text-3xl sm:text-4xl leading-tight">
            "Serviço de soldagem excepcional. Atendeu todas as nossas necessidades com qualidade e rapidez. Super recomendo."
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <img src={IMAGES.welder2} alt="Carlos Silva" className="h-12 w-12 rounded-full object-cover border-2 border-primary" />
            <div className="text-left">
              <div className="font-semibold">Carlos Silva</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Cliente Industrial</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative isolate py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={IMAGES.pipe} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-6xl">
            Pronto para resolver sua <span className="text-gradient-spark">demanda de solda?</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Fale com nossa equipe técnica e receba orçamento ágil para sua operação.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-md bg-gradient-spark px-8 py-4 text-base font-bold uppercase tracking-wider text-primary-foreground shadow-spark transition-smooth hover:scale-105"
          >
            Solicitar Orçamento Agora <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </>
  );
}
