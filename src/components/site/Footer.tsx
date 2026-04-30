import { Link } from "@tanstack/react-router";
import { Flame, Phone, MapPin, Clock } from "lucide-react";
import { WHATSAPP_URL, PHONE_DISPLAY } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-gradient-steel">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-spark">
                <Flame className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display text-xl tracking-wider">FUSOMAX</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Soldas Industriais</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm text-muted-foreground leading-relaxed">
              Soldagem industrial no local para indústrias, oficinas, construtoras e ferramentarias.
              Atendimento técnico em toda a Grande São Paulo, com agilidade, segurança e acabamento de excelência.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-gradient-spark px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-spark transition-smooth hover:scale-105"
            >
              Solicitar Orçamento
            </a>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-foreground">Navegação</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-smooth">Início</Link></li>
              <li><Link to="/servicos" className="hover:text-primary transition-smooth">Serviços</Link></li>
              <li><Link to="/segmentos" className="hover:text-primary transition-smooth">Segmentos</Link></li>
              <li><Link to="/sobre" className="hover:text-primary transition-smooth">Sobre</Link></li>
              <li><Link to="/contato" className="hover:text-primary transition-smooth">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-foreground">Contato</h4>
            <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-primary">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span>Grande São Paulo — SP</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span>Seg a Sáb · 7h às 18h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Fusomax Soldas. Todos os direitos reservados.</p>
          <p className="uppercase tracking-[0.2em]">CNPJ · Soldagem Industrial</p>
        </div>
      </div>
    </footer>
  );
}
