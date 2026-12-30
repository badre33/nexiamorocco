import { useLocation } from "react-router-dom";
import messages from "@/data/whatsapp.json";

function link(text: string) {
  return "https://wa.me/212699024526?text=" + encodeURIComponent(text).replace(/'/g, "%27");
}

export const applicationUrl = link(messages.candidature);

export function useWhatsApp() {
  const path = useLocation().pathname.toLowerCase().replace(/\/+$/, "") + "/";
  const text = (messages as Record<string, string>)[path];
  return link(text ?? "Bonjour, je souhaite contacter Nexia Morocco.");
}
