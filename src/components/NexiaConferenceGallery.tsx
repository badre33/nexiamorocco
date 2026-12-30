import { useSimpleLanguage } from "@/hooks/useSimpleLanguage";

const photos = [
  {
    id: "01",
    fr: "Couverture de la conférence Afrique et Moyen-Orient avec Jalal Bensaid au micro, à Pretoria, du 9 au 11 avril 2025.",
    en: "Cover for the Africa and Middle East conference showing Jalal Bensaid with a microphone in Pretoria, 9–11 April 2025.",
  },
  {
    id: "02",
    fr: "Jalal Bensaid debout, micro en main, à côté d’un texte sur la participation de Nexia Morocco à Pretoria.",
    en: "Jalal Bensaid standing with a microphone next to a note about Nexia Morocco’s participation in Pretoria.",
  },
  {
    id: "03",
    fr: "Deux participants échangent autour d’une table pendant la conférence régionale Nexia.",
    en: "Two participants in conversation at a table during the Nexia regional conference.",
  },
  {
    id: "04",
    fr: "Une intervenante présente une diapositive devant des participants assis dans la salle de conférence.",
    en: "A speaker presents a slide to participants seated in the conference room.",
  },
  {
    id: "05",
    fr: "Les participants posent en rang devant une terrasse, sur la pelouse.",
    en: "Participants lined up on the lawn in front of a terrace for a group photo.",
  },
  {
    id: "06",
    fr: "Photo de groupe dans le jardin, avec des participants accroupis au premier rang.",
    en: "Group photo in the garden, with participants crouching in the front row.",
  },
];

const imageDirectory = "/images/pretoria-2025";

export default function NexiaConferenceGallery() {
  const { language } = useSimpleLanguage();
  const english = language === "en";

  return (
    <section id="reseau-nexia-international" aria-labelledby="reseau-nexia-title" className="bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 id="reseau-nexia-title" className="mb-5 font-poppins text-3xl font-bold text-nexia-primary md:text-5xl">
          {english ? "Member of the Nexia International network" : "Membre du réseau Nexia International"}
        </h2>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-nexia-primary">
          {english
            ? "Nexia Morocco took part in the network’s Africa and Middle East regional conference in Pretoria, South Africa, from 9 to 11 April 2025."
            : "Nexia Morocco a participé à la conférence régionale Afrique et Moyen-Orient du réseau, à Pretoria, en Afrique du Sud, du 9 au 11 avril 2025."}
        </p>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {photos.map((photo) => {
            const thumbnail = `${imageDirectory}/${photo.id}-480.webp`;
            const fullSize = `${imageDirectory}/${photo.id}-1080.webp`;

            return (
              <li key={photo.id}>
                <a href={fullSize} className="block overflow-hidden rounded-xl border border-slate-200 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nexia-primary">
                  <img
                    src={thumbnail}
                    srcSet={`${thumbnail} 480w, ${fullSize} 1080w`}
                    sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, calc(100vw - 48px)"
                    width={480}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    alt={english ? photo.en : photo.fr}
                    className="block h-auto w-full"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
