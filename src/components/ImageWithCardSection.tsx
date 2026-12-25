import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useSimpleLanguage } from "@/hooks/useSimpleLanguage";

export default function ImageWithCardSection() {
  const { language } = useSimpleLanguage();
  const isEnglish = language === "en";

  return (
    <section id="presentation-2026" className="relative py-0 scroll-mt-24">
      {/* Background Image */}
      <div className="relative h-[600px] overflow-hidden">
        <img
          src="/uploads/06eb7b25-b3c4-4644-98e3-2e17f8aedcc7.png"
          alt="Professional team celebrating success"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
      </div>

      {/* Overlaid Card */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            {/* Card Content */}
            <div className="bg-nexia-primary p-8 rounded-lg shadow-professional max-w-lg">
              <p className="text-nexia-secondary text-sm uppercase tracking-wide mb-4">
                {isEnglish ? "CORPORATE PRESENTATION" : "PRÉSENTATION INSTITUTIONNELLE"}
              </p>
              <h4 className="text-3xl font-bold text-white mb-6">
                Nexia Morocco 2026
              </h4>
              <p className="text-white/90 mb-8 leading-relaxed">
                {isEnglish
                  ? "Discover our firm, services and expertise. Download the presentation in your preferred language."
                  : "Découvrez notre cabinet, nos services et notre expertise. Téléchargez la présentation dans la langue de votre choix."}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button asChild variant="nexia" size="lg" className="w-full h-auto min-h-12 whitespace-normal justify-center gap-2 px-4 py-3 text-nexia-primary focus-visible:ring-white">
                  <a href="/documents/presentation-nexia-morocco-2026.pdf" download="Nexia-Morocco-2026-FR.pdf" aria-label={isEnglish ? "Download the French presentation (PDF)" : "Télécharger la présentation en français (PDF)"}>
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Français (PDF)
                  </a>
                </Button>
                <Button asChild variant="nexia" size="lg" className="w-full h-auto min-h-12 whitespace-normal justify-center gap-2 px-4 py-3 text-nexia-primary focus-visible:ring-white">
                  <a href="/documents/presentation-nexia-morocco-2026-en.pdf" download="Nexia-Morocco-2026-EN.pdf" aria-label={isEnglish ? "Download the English presentation (PDF)" : "Télécharger la présentation en anglais (PDF)"}>
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    English (PDF)
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
