import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Target, Eye, Heart, ArrowRight } from "lucide-react";
import { WHATSAPP_URL, IMAGES } from "@/lib/site";
import { PageHeader } from "./servicos";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a Fusomax — Especialistas em Soldagem Industrial" },
      { name: "description", content: "Conheça a história, missão e valores da Fusomax Soldas. Especialistas em soldagem industrial atendendo a Grande São Paulo há mais de 10 anos." },
      { property: "og:title", content: "Sobre a Fusomax Soldas" },
      { property: "og:description", content: "Mais de 10 anos forjando confiança em soldagem industrial." },
      { property: "og:image", content: IMAGES.workshop },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <>
      <PageHeader
        eyebrow="Quem somos"
        title="Soldagem é a nossa língua"
        desc="Mais de 10 anos forjando confiança técnica para indústrias, oficinas, construtoras e ferramentarias da Grande São Paulo."
        img={IMAGES.workshop}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-16 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Nossa história</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Tradição construída a cada filete de solda</h2>
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                A Fusomax nasceu da convicção de que serviços de soldagem industrial precisam ser executados
                com a mesma excelência técnica que se exige de uma engrenagem de precisão. Começamos atendendo
                pequenas oficinas e crescemos junto de quem confiou na nossa entrega.
              </p>
              <p>
                Hoje somos referência em soldagem no local, com soldadores qualificados que vão até a sua empresa,
                obra ou ferramentaria. Nossa rotina é resolver: do reparo emergencial às demandas recorrentes
                de produção.
              </p>
              <p>
                Trabalhamos com transparência, prazo cumprido e padrão técnico. É isso que faz nossos clientes
                voltarem.
              </p>
            </div>
            <ul className="mt-10 grid gap-3">
              {[
                "Profissionais experientes e EPIs completos",
                "Equipamentos próprios MIG/MAG, TIG e eletrodo",
                "Atendimento técnico ágil em toda a Grande SP",
                "Sem encargos trabalhistas para o contratante",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img src={IMAGES.workshop} alt="Oficina" className="rounded-xl object-cover aspect-[3/4] shadow-card" />
            <img src={IMAGES.sparks} alt="Solda em ação" className="rounded-xl object-cover aspect-[3/4] mt-12 shadow-card" />
            <img src={IMAGES.team} alt="Equipe" className="rounded-xl object-cover aspect-[3/4] -mt-8 shadow-card" />
            <img src={IMAGES.helmet} alt="Soldador" className="rounded-xl object-cover aspect-[3/4] mt-4 shadow-card" />
          </div>
        </div>
      </section>

      {/* MISSÃO VISÃO VALORES */}
      <section className="py-24 bg-card/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Nossos pilares</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">O que nos move</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: "Missão", desc: "Entregar soldagem industrial de excelência, no local do cliente, com agilidade, segurança e padrão técnico." },
              { icon: Eye, title: "Visão", desc: "Ser referência em terceirização técnica de soldagem na Grande São Paulo, reconhecida pela confiança." },
              { icon: Heart, title: "Valores", desc: "Compromisso técnico, transparência, segurança operacional e respeito ao prazo do cliente." },
            ].map((p) => (
              <div key={p.title} className="rounded-xl border border-border bg-card p-8 transition-smooth hover:border-primary/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-spark shadow-spark">
                  <p.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mt-6 text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-4xl sm:text-5xl">
            Vamos <span className="text-gradient-spark">construir juntos</span>?
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            Conte sua demanda e receba uma proposta técnica em até 24h.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-md bg-gradient-spark px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-spark transition-smooth hover:scale-105"
          >
            Solicitar Orçamento <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
