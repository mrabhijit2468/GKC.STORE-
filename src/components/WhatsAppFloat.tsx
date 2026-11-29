import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../config/storeConfig";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink(
        "Hello GKC STORE! I would like to ask about sizes and availability."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GKC STORE on WhatsApp (+977 9848355168)"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 border border-[#0F0F0F] bg-[#0F0F0F] px-4 py-3 text-xs font-medium tracking-wide text-white shadow-lg hover:bg-[#262626] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
