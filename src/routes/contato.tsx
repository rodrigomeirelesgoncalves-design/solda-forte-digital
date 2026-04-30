import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, MessageCircle, Mail } from "lucide-react";
import { WHATSAPP_URL, PHONE_DISPLAY, IMAGES } from "@/lib/site";
import { PageHeader } from "./servicos";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Fusomax Soldas | Orçamento de Soldagem Industrial" },
      { name: "description", content: "Entre em contato com a Fusomax Soldas. Atendimento via WhatsApp, telefone e formulário. Orçamento técnico em até 24h." },
      { property: "og:title", content: "Contato — Fusomax Soldas" },
      { property: "og:description", content: "Solicite orçamento de soldagem industrial na Grande São Paulo." },
      { property: "og:image", content: IMAGES.team },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Fale com a gente"
        title="Vamos resolver sua demanda"
        desc="Atendimento técnico ágil. Conte seu desafio e receba uma proposta em até 24h."
        img={IMAGES.team}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-5">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl border border-primary/40 bg-gradient-steel p-8 transition-smooth hover:border-primary hover:-translate-y-1 shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-spark shadow-spark">
                  <MessageCircle className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-primary">Resposta rápida</p>
                  <h3 className="text-2xl mt-1">WhatsApp</h3>
                </div>
              </div>
              <p className="mt-5 text-muted-foreground">
                Canal preferencial. Envie sua demanda agora e receba retorno em minutos no horário comercial.
              </p>
              <span className="mt-6 inline-block text-sm font-bold text-primary uppercase tracking-wider">
                Iniciar conversa →
              </span>
            </a>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Phone, label: "Telefone", value: PHONE_DISPLAY },
                { icon: MapPin, label: "Região", value: "Grande SP" },
                { icon: Clock, label: "Horário", value: "Seg–Sáb · 7h–18h" },
                { icon: Mail, label: "Atendimento", value: "Sob demanda" },
              ].map((c) => (
                <div key={c.label} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.label}</p>
                  <p className="mt-1 font-semibold">{c.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            className="lg:col-span-3 rounded-xl border border-border bg-card p-8 md:p-10 shadow-card space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const msg = `Olá, sou ${f.get("nome")} (${f.get("empresa") || "—"}). Telefone: ${f.get("telefone")}. Demanda: ${f.get("mensagem")}`;
              window.open(`https://wa.me/5511910156085?text=${encodeURIComponent(msg)}`, "_blank");
            }}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Formulário rápido</p>
              <h3 className="mt-2 text-3xl">Solicite seu orçamento</h3>
              <p className="mt-2 text-sm text-muted-foreground">Preencha e enviaremos sua mensagem direto pelo WhatsApp.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nome*" name="nome" required />
              <Field label="Empresa" name="empresa" />
              <Field label="Telefone*" name="telefone" required type="tel" />
              <Field label="E-mail" name="email" type="email" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Sua demanda*</label>
              <textarea
                name="mensagem"
                required
                rows={5}
                placeholder="Descreva o serviço de solda que precisa, local e prazo..."
                className="mt-2 w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none transition-smooth"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-gradient-spark px-6 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-spark transition-smooth hover:scale-[1.02]"
            >
              Enviar via WhatsApp
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Ao enviar, você abrirá uma conversa no WhatsApp com nossa equipe técnica.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, required, type = "text" }: { label: string; name: string; required?: boolean; type?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input
        name={name}
        required={required}
        type={type}
        className="mt-2 w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none transition-smooth"
      />
    </div>
  );
}
