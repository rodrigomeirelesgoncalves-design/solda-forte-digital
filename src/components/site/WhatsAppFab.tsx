import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[oklch(0.72_0.18_150)] text-white shadow-spark transition-smooth hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2.2} />
      <span className="absolute inset-0 rounded-full bg-[oklch(0.72_0.18_150)] animate-ping opacity-30" />
    </a>
  );
}
