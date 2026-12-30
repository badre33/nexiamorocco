import { useWhatsApp } from "@/hooks/useWhatsApp";
type MobileServiceContactProps = {
  slug: string;
  language?: "fr" | "en";
};

export default function MobileServiceContact({ slug, language = "fr" }: MobileServiceContactProps) {
  const whatsappUrl = useWhatsApp();
  return (
    <div className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:hidden">
      <nav
        aria-label={language === "fr" ? "Contacter Nexia Morocco" : "Contact Nexia Morocco"}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-lg"
      >
        <a
          href="tel:+212522364377"
          data-tracking-location={`service_mobile_${slug}_phone`}
          className="flex min-h-11 items-center justify-center rounded bg-nexia-primary px-3 font-semibold text-white"
        >
          {language === "fr" ? "Appeler" : "Call"}
        </a>
        <a
          href={whatsappUrl}
          data-tracking-location={`service_mobile_${slug}_whatsapp`}
          className="flex min-h-11 items-center justify-center rounded border border-nexia-primary px-3 font-semibold text-nexia-primary"
        >
          WhatsApp
        </a>
      </nav>
    </div>
  );
}
