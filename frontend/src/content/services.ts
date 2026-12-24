//frontend/src/content/services.ts

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "industrial-cleaning",
    title: "Industriereinigung",
    description:
      "Industriereinigungen müssen ganz anderen Ansprüchen gerecht werden als etwa die Unterhaltsreinigung. Uns ist kein Auftrag zu anspruchsvoll. Wir bieten Ihnen höchste Servicequalität, tadellose Sauberkeit und Ihrem Betrieb wertvolle Entlastung – auch unter laufenden Produktionsbedingungen und mit Blick auf Arbeitssicherheit.",
    icon: "Sparkles",
    image: "/images/Gemini_Generated_Image_213690085002a80b-2.jpeg",
    features: [
      "Maschinen- und Produktionsflächen",
      "Reinigung unter Betriebsbedingungen",
      "Arbeitssicherheit und Compliance",
    ],
  },
  {
    slug: "facade-cleaning",
    title: "Fassadenreinigung",
    description:
      "Witterung, Straßenverkehr und andere äußere Einflüsse wirken sich mit der Zeit sehr auf den Zustand einer Fassade aus. Wir bieten Ihnen kompetente und umweltfreundliche Reinigungsverfahren für eine langfristige Werterhaltung Ihrer Immobilie – von der Hochdruckreinigung über die Graffiti-Entfernung bis zur schonenden Glasreinigung.",
    icon: "Building",
    image: "/images/Gemini_Generated_Image_213690085002a80b-3.jpeg",
    features: [
      "Hochdruckreinigung",
      "Graffiti-Entfernung",
      "Umweltfreundliche Verfahren",
    ],
  },
  {
    slug: "special-cleaning",
    title: "Sonderreinigung",
    description:
      "Wir sind Ihr Spezialist für Sonderreinigungen, die über den Rahmen üblicher Arbeitsabläufe hinausgehen. So bieten wir Ihnen Spezial- und Sonderdienstleistungen in der Gebäudereinigung an, etwa Teppich- und Polstermöbelreinigung, Fliesensanierung oder Holzbodensanierung – individuell auf Ihre Anforderungen abgestimmt.",
    icon: "ShieldCheck",
    image: "/images/Gemini_Generated_Image_213690085002a80b-1.jpeg",
    features: [
      "Teppich- und Polstermöbelreinigung",
      "Fliesen- und Holzbodensanierung",
      "Individuelle Sonderaufträge",
    ],
  },
  {
    slug: "office-cleaning",
    title: "Unterhaltsreinigung",
    description:
      "Die Unterhaltsreinigung umfasst sich in festgelegten Zeitabständen wiederholende Reinigungsarbeiten. Unsere Fachkräfte übernehmen alle Reinigungsmethoden und Pflegemaßnahmen an Bodenflächen und Raumausstattungen – zuverlässig, dokumentiert und exakt auf die Anforderungen Ihres Objekts abgestimmt.",
    icon: "Briefcase",
    image: "/images/Gemini_Generated_Image_213690085002a80b.jpeg",
    features: [
      "Boden- und Raumausstattungspflege",
      "Feste Reinigungsintervalle",
      "Dokumentierte Leistungserbringung",
    ],
  },
  {
    slug: "window-cleaning",
    title: "Glasreinigung",
    description:
      "Professionelle Glas- und Rahmenreinigung ist ein wichtiger Bestandteil unseres Dienstleistungsspektrums. Wir sorgen dafür, dass Ihre Fenster wieder glänzen und Sie ungetrübte Aussichten genießen können – von der Innen- und Außenreinigung bis zur Rahmen- und Falzpflege, auch in der Höhe.",
    icon: "AppWindow",
    image: "/images/Gemini_Generated_Image_213690085002a80b-1.jpeg",
    features: [
      "Innen- und Außenreinigung",
      "Rahmen- und Falzpflege",
      "Höhenzugang bis zur Hochhausetage",
    ],
  },
  {
    slug: "floor-care",
    title: "Bodenpflege",
    description:
      "Restaurierung und Pflege für alle Bodenarten – von Teppich über Parkett bis Fliesen. Wir entfernen alte Wachsschichten, extrahieren Teppiche und frischen Fugen auf – für einen gepflegten, werthaltigen Eindruck Ihrer Räume.",
    icon: "Layers",
    image: "/images/Gemini_Generated_Image_6ae2d1a1addcf968-2.jpeg",
    features: [
      "Strippen und Wachsen",
      "Teppich-Extraktion",
      "Fliesen- und Fugenpflege",
    ],
  },
  {
    slug: "disinfection",
    title: "Desinfektionsreinigung",
    description:
      "Zertifizierte Desinfektion für sensible Bereiche mit hoher Kontaktfrequenz. Wir arbeiten mit krankenhausgeeigneten Mitteln und dokumentieren jede Maßnahme – für nachweisbare Hygiene und Sicherheit in Ihrem Objekt.",
    icon: "Shield",
    image: "/images/Gemini_Generated_Image_6ae2d1a1addcf968.jpeg",
    features: [
      "Krankenhausgeeignete Mittel",
      "Elektrostatisches Sprühen",
      "Dokumentierte Ergebnisse",
    ],
  },
  {
    slug: "post-construction",
    title: "Baureinigung",
    description:
      "Unsere professionellen Fachkräfte begleiten Sie in allen Phasen Ihres Bauvorhabens und übernehmen sowohl die Baugrobreinigung als auch Zwischenreinigungen und schließlich die Bauend- und Baufeinreinigung. So übergeben Sie Ihr Objekt termingerecht und bezugsfertig.",
    icon: "Hammer",
    image: "/images/Gemini_Generated_Image_6ae2d1a1addcf968-1.jpeg",
    features: [
      "Baugrobreinigung",
      "Zwischenreinigung",
      "Bauend- und Baufeinreinigung",
    ],
  },
];