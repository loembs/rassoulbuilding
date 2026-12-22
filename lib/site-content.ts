export const siteInfo = {
  name: "RASSOUL Building",
  tagline: "Bâtir l’excellence. Valoriser le patrimoine.",
  activityIntro:
    "Nos activités ont débuté en 2001 dans la distribution de matériel de construction à la promotion immobilière.",
  founded: "2001",
  phonePrimary: "+221 71 187 76 76",
  phonePrimaryHref: "tel:+221711877676",
  phoneSecondary: "+221 77 865 48 48",
  phoneSecondaryHref: "tel:+221778654848",
  whatsappNumber: "221778654848",
  email: "contact@rassoulbuilding.com",
  addressLine1: "Mermoz, Lot N° 01",
  addressLine2: "Derrière le centre commercial Auchan · KFC · Pathé Cinéma",
  addressCity: "Dakar, Sénégal",
  hours: "Du lundi au samedi, de 9 h à 17 h",
} as const

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const brandValues = [
  {
    number: "01",
    title: "La persévérance",
    description: "Un engagement constant sur le terrain depuis 2001 pour mener chaque projet jusqu’à son aboutissement.",
  },
  {
    number: "02",
    title: "L’innovation",
    description: "Des conceptions architecturales actuelles, des espaces optimisés et des solutions durables adaptées à Dakar.",
  },
  {
    number: "03",
    title: "Le culte de l’excellence",
    description: "L’exigence portée à chaque détail, du choix des matériaux nobles jusqu’aux finitions livrées.",
  },
  {
    number: "04",
    title: "L’intégrité",
    description: "Des engagements clairs sur les délais, les prestations et l’accompagnement, tenus en toute transparence.",
  },
] as const

export const activities = [
  {
    slug: "promotion-immobiliere-partenariat",
    title: "Promotion immobilière & partenariat",
    shortTitle: "Promotion immobilière",
    label: "Concevoir & investir",
    image: "/images/realisation-salon.png",
    imageAlt: "Réalisation résidentielle signée RASSOUL Building à Dakar",
    teaser: "Des résidences haut de gamme et des partenariats fonciers sur mesure, pensés pour valoriser votre patrimoine à Dakar.",
    lead: "Nos activités ont débuté en 2001 dans la distribution de matériel de construction à la promotion immobilière. Nous concevons des programmes durables à forte valeur patrimoniale.",
    highlights: ["Emplacements stratégiques à Dakar", "Matériaux nobles & finitions contrôlées", "Montages de partenariat foncier transparents"],
    sections: [
      {
        heading: "Promotion immobilière",
        paragraphs: [
          "La satisfaction de nos clients est notre priorité absolue. Que vous souhaitiez investir dans un bien locatif ou acquérir votre appartement résidentiel à Dakar, nous vous proposons des solutions immobilières personnalisées, adaptées à vos objectifs et à votre rythme de vie.",
          "Nos programmes sont imaginés avec le souci constant de la qualité, tant au niveau de l’architecture et des volumes que des prestations et matériaux sélectionnés. Notre ambition : vous livrer des résidences haut de gamme qui valorisent durablement votre investissement.",
        ],
      },
      {
        heading: "Partenariat foncier & co-développement",
        paragraphs: [
          "Propriétaire foncier ou investisseur, bâtissez avec RASSOUL Building un avenir prometteur. Forts de notre expérience terrain depuis 2001, nous structurons des partenariats clairs, équitables et sécurisés juridiquement pour révéler tout le potentiel de vos terrains.",
          "Votre résidence est bien plus qu’un actif immobilier : c’est un cadre de vie durable où se construisent des souvenirs. Faites de RASSOUL Building votre partenaire de confiance au Sénégal.",
        ],
      },
    ],
  },
  {
    slug: "marchand-de-bien",
    title: "Marchand de biens",
    shortTitle: "Marchand de biens",
    label: "De la recherche aux clés",
    image: "/images/marchand-de-bien.webp",
    imageAlt: "Accompagnement d’acquisition immobilière à Dakar",
    teaser: "Une sélection rigoureuse d’opportunités et un accompagnement sécurisé de la recherche jusqu’à la remise des clés.",
    lead: "Nous simplifions votre acquisition immobilière de A à Z : identification d’opportunités rares, sécurisation notariale, financement et remise des clés en toute sérénité.",
    highlights: ["Sélection d’actifs à fort potentiel", "Vérification foncière & notariale complète", "Réseau de partenaires bancaires au Sénégal"],
    sections: [
      {
        heading: "Un parcours d’acquisition en toute confiance",
        paragraphs: [
          "Nous simplifions votre projet immobilier de A à Z. De la recherche du terrain ou du bien idéal à la remise des clés, notre équipe vous accompagne à chaque étape en toute transparence.",
          "Plus qu’une transaction, nous cultivons une relation durable de confiance. Nous restons à vos côtés avant, pendant et après la finalisation de votre acquisition, que vous résidiez à Dakar ou au sein de la diaspora.",
          "Pour fluidifier vos démarches, nous mettons à votre disposition un réseau de partenaires financiers et bancaires dédiés à l’accompagnement de votre financement immobilier.",
        ],
      },
    ],
  },
  {
    slug: "second-oeuvre",
    title: "Second œuvre & finitions",
    shortTitle: "Second œuvre",
    label: "L’exigence du détail",
    image: "/images/second-oeuvre-2.jpg",
    imageAlt: "Cuisine haut de gamme livrée par RASSOUL Building avec îlot bois noyer, marbre Calacatta et gorges LED dorées",
    teaser: "Marbre grand format, menuiseries sur mesure, cuisines équipées et éclairages architecturaux réalisés avec rigueur.",
    lead: "Les finitions font toute la différence entre un bâtiment ordinaire et une adresse d’exception. Confiez votre second œuvre à une équipe née dans la maîtrise des matériaux nobles.",
    highlights: ["Marbre & revêtements grand format", "Cuisines équipées & plans granit", "Faux plafonds LED, menuiserie & sanitaires premium"],
    sections: [
      {
        heading: "Des finitions livrées au millimètre",
        paragraphs: [
          "Nos activités ont débuté en 2001 dans la distribution de matériel de construction à la promotion immobilière : nous possédons une connaissance intime de la durabilité, de l’esthétique et de la mise en œuvre de chaque revêtement.",
          "De la sélection du marbre, du bois, des menuiseries aluminium et des équipements de cuisine jusqu’à la réception du chantier, nos équipes veillent à livrer des espaces lumineux, pérennes et immédiatement habitables.",
        ],
      },
    ],
  },
  {
    slug: "gestion-immobiliere-syndic",
    title: "Gestion immobilière & syndic",
    shortTitle: "Gestion & syndic",
    label: "Préserver votre patrimoine",
    image: "/images/gestion-immobiliere.webp",
    imageAlt: "Vue urbaine et gestion patrimoniale de résidences à Dakar",
    teaser: "Une gestion transparente pour optimiser votre rendement locatif et préserver le standing de votre résidence.",
    lead: "Confiez la gestion de votre bien et de votre copropriété à ceux qui connaissent parfaitement l’immeuble. Nous protégeons la valeur de votre patrimoine dans la durée.",
    highlights: ["Gestion locative & suivi des loyers", "Syndic professionnel transparent", "Maintenance technique & sécurité 24/7"],
    sections: [
      {
        heading: "Gestion immobilière & locative",
        paragraphs: [
          "Confiez-nous la gestion de votre patrimoine immobilier à Dakar. Forts de notre expertise locale, nous assurons une gestion rigoureuse, réactive et totalement transparente, idéale notamment pour les propriétaires résidant à l’étranger.",
          "Mise en location, sélection des locataires, suivi d’entretien ou arbitrage patrimonial : nous mettons tout en œuvre pour sécuriser et valoriser votre rendement.",
        ],
      },
      {
        heading: "Syndic de copropriété",
        paragraphs: [
          "En confiant le syndic de votre copropriété à ceux qui l’ont construite, vous choisissez la pérennité et la tranquillité d’esprit.",
          "Notre équipe veille au bon fonctionnement des équipements communs (ascenseurs, groupe électrogène, sécurité, entretien) afin de maintenir votre résidence à son meilleur niveau de standing année après année.",
        ],
      },
    ],
  },
] as const

export const projects = [
  {
    slug: "calacatta",
    name: "Résidence Calacatta · RASSOUL",
    status: "Programme phare",
    district: "Ouest Foire · VDN",
    label: "Programme immobilier RASSOUL · Ouest Foire",
    image: "/images/calacatta.webp",
    imageAlt: "Résidence Calacatta par RASSOUL à Ouest Foire VDN, Dakar",
    location: "Ouest Foire, VDN · Dakar",
    subtitle: "Des panoramas rares sur les grands horizons de Dakar, signés RASSOUL.",
    cardDescription: "Un immeuble contemporain de 8 étages signé RASSOUL sur l’axe VDN, du F3 au penthouse Duplex 435 m², avec vue sur la Renaissance, les Mamelles et l’océan.",
    lead: "Au cœur de l’axe stratégique de la VDN à Ouest Foire, la Résidence Calacatta par RASSOUL marie élégance architecturale, volumes familiaux et vue dégagée sur Dakar.",
    paragraphs: [
      "Implantée à côté de l’hypermarché Exclusive, cette résidence de 8 étages développée par RASSOUL bénéficie d’une position dominante offrant des perspectives remarquables sur le Monument de la Renaissance, le phare des Mamelles et l’océan Atlantique.",
      "Du F3 optimisé de 96 m² au spectaculaire penthouse Duplex de 435 m², chaque configuration signée RASSOUL privilégie la fluidité des espaces de réception, le confort des suites parentales et la double cuisine européenne et africaine.",
    ],
    highlights: [
      { value: "8 étages", label: "Position dominante VDN" },
      { value: "F3 au Duplex", label: "4 configurations" },
      { value: "96 à 435 m²", label: "Surfaces généreuses" },
    ],
    facts: ["Ouest Foire · VDN", "Programme RASSOUL", "Immeuble de 8 étages", "Du F3 au Duplex 435 m²"],
    residences: [
      { name: "F3", area: "96 m²", detail: "Salon lumineux, espace familial, suite parentale, chambre enfant et cuisine aménagée." },
      { name: "F4", area: "137 m²", detail: "Grand salon, hall familial, suite parentale, deux chambres enfants et buanderie dédiée." },
      { name: "F5", area: "235 m²", detail: "Vastes espaces de réception, suite parentale, trois chambres, cuisines européenne et africaine." },
      { name: "Duplex", area: "435 m²", detail: "Penthouse d’exception en duplex, grands salons panoramiques, suite parentale et espaces familiaux." },
    ],
    gallery: [
      {
        src: "/images/realisation-salon.png",
        title: "Salon marbre Calacatta",
        caption: "Sols brillants effet Calacatta, volumes traversants et éclairage d’ambiance.",
      },
      {
        src: "/images/realisation-terrasse.png",
        title: "Terrasse panoramique",
        caption: "Large balcon filant avec baies vitrées aluminium et garde-corps bois-métal.",
      },
      {
        src: "/images/realisation-cuisine.png",
        title: "Cuisine contemporaine",
        caption: "Finitions soignées, granit noir et rangements fonctionnels.",
      },
    ],
  },
  {
    slug: "onyx",
    name: "Projet ONYX",
    status: "Résidence signature",
    district: "Mermoz",
    label: "Résidence signature RASSOUL · Mermoz",
    image: "/images/onyx/onyx-facade.jpg",
    imageAlt: "Façade réelle actuelle du Projet ONYX par RASSOUL à Mermoz, Dakar",
    presentationImage: "/images/onyx/onyx-int-6.jpg",
    presentationImageAlt: "Grand salon lumineux à double baie vitrée du Projet ONYX à Mermoz",
    location: "Mermoz, Dakar",
    subtitle: "Le luxe d’une villa en hauteur au cœur de Mermoz.",
    cardDescription: "Une copropriété intimiste de très haut standing signée RASSOUL avec appartements F4 et F5 aux volumes généreux, à deux pas d’Auchan, KFC et Pathé Cinéma.",
    lead: "Découvrez le privilège d’une villa en hauteur dans une résidence d’exception signée RASSOUL, idéalement située à Mermoz, à deux pas du centre commercial Auchan, de KFC et du Pathé Cinéma.",
    paragraphs: [
      "Répartie sur une architecture élancée, la résidence ONYX propose de somptueux appartements F4 et F5 (jusqu’à 290 m² par palier), conjuguant vues dégagées, lumière naturelle et intimité absolue.",
      "Pensée comme une copropriété confidentielle et sécurisée, chaque prestation (double cuisine équipée, jacuzzi, salle fitness, groupe électrogène et syndic intégré RASSOUL) a été conçue pour un art de vivre sans compromis à Dakar.",
    ],
    highlights: [
      { value: "R+8 / 10", label: "Niveaux d’architecture" },
      { value: "F4 & F5", label: "Appartements d’exception" },
      { value: "290 m²", label: "Volumes jusqu’à par palier" },
    ],
    facts: ["Mermoz, Dakar", "Appartements F4 & F5", "Copropriété intimiste", "Prestations haut standing"],
    features: [
      "Ascenseur moderne",
      "Sécurité 24h/24",
      "Parking en rez-de-chaussée",
      "Vidéosurveillance intégrale",
      "Salle polyvalente",
      "Terrasse aménagée",
      "Groupe électrogène",
      "Espace Jacuzzi",
      "Salle de fitness",
      "Réserve d’eau sécurisée",
      "Double cuisine équipée",
      "Syndic de copropriété RASSOUL",
    ],
    gallery: [
      {
        src: "/images/onyx/onyx-int-6.jpg",
        title: "Grand séjour à double baie vitrée",
        caption: "Vast séjour lumineux, sol pierre grand format, faux plafond à gorges encastrées et accès terrasse.",
      },
      {
        src: "/images/onyx/onyx-int-2.jpg",
        title: "Pièce de vie avec mur en marbre veiné",
        caption: "Mur d’accent en marbre grand format, niche encastrée, menuiserie aluminium et plafond caissonné.",
      },
      {
        src: "/images/onyx/onyx-int-8.jpg",
        title: "Salle d’eau double vasque en pierre",
        caption: "Double vasque monolithique suspendue en travertin, robinetterie encastrée et habillage pierre pleine hauteur.",
      },
      {
        src: "/images/onyx/onyx-int-4.jpg",
        title: "Vasque sculptée & marbre Calacatta",
        caption: "Plan vasque taillé en pierre naturelle sur revêtement mural en marbre blanc veiné.",
      },
      {
        src: "/images/onyx/onyx-int-3.jpg",
        title: "Douche à l’italienne ciel de pluie",
        caption: "Pommeau pluie inox encastré au plafond, mitigeur mural minimaliste et niche intégrée.",
      },
      {
        src: "/images/onyx/onyx-int-5.jpg",
        title: "Hall traversant & volumes d’entrée",
        caption: "Circulations amples, porte d’entrée bois noble et revêtement de sol continu grand format.",
      },
      {
        src: "/images/onyx/onyx-int-9.jpg",
        title: "Chambre lumineuse avec balcon",
        caption: "Grande baie coulissante aluminium, climatisation pré-installée et ouverture sur Mermoz.",
      },
    ],
  },
  {
    slug: "cite-rassoul-vdn-3",
    name: "Cité RASSOUL VDN 3",
    status: "Développement VDN 3",
    district: "VDN 3",
    label: "Programme immobilier RASSOUL · VDN 3",
    image: "/images/realisation-terrasse.png",
    imageAlt: "Vue réelle d’une réalisation RASSOUL Building sur l’axe VDN à Dakar",
    location: "VDN 3 · Dakar",
    subtitle: "Une adresse d’avenir sur le nouvel axe résidentiel de Dakar.",
    cardDescription: "Un programme immobilier RASSOUL pensé pour conjuguer accessibilité, confort moderne et valorisation patrimoniale sur la VDN 3.",
    lead: "Découvrez Cité RASSOUL VDN 3 : un développement résidentiel stratégiquement positionné sur l’axe d’avenir de la VDN 3 à Dakar.",
    paragraphs: [
      "Le programme Cité RASSOUL VDN 3 s’inscrit dans la vision de long terme de RASSOUL Building : anticiper les quartiers porteurs de Dakar et y bâtir des résidences pérennes aux standards de qualité exigeants.",
      "Pour recevoir le dossier de présentation, consulter les typologies disponibles et découvrir les conditions de réservation, notre équipe commerciale vous accompagne personnellement.",
    ],
    highlights: [
      { value: "VDN 3", label: "Axe en plein essor" },
      { value: "Dakar", label: "Accessibilité rapide" },
      { value: "Sur dossier", label: "Disponibilités & plans" },
    ],
    facts: ["VDN 3 · Dakar", "Programme RASSOUL", "Renseignements & plans sur demande"],
    gallery: [
      {
        src: "/images/realisation-terrasse.png",
        title: "Terrasses & ouvertures",
        caption: "Baies coulissantes aluminium et balcons généreux ouverts sur Dakar.",
      },
      {
        src: "/images/realisation-cuisine.png",
        title: "Cuisines équipées",
        caption: "Des cuisines durables au design épuré, prêtes à vivre.",
      },
      {
        src: "/images/realisation-salon.png",
        title: "Qualité des intérieurs",
        caption: "Soin porté aux sols, plafonds et circulations lumineuses.",
      },
    ],
  },
] as const

export const historyProjects = [
  {
    id: "historique-cite-rassoul-vdn3",
    title: "Cité RASSOUL VDN 3",
    location: "VDN 3, Dakar",
    caption: "Développement foncier et résidentiel RASSOUL sur l’axe d’avenir de la VDN 3.",
    // TODO: remplacer par la photo réelle du terrain Cité RASSOUL VDN 3 dès réception
    image: "/images/realisation-terrasse.png",
    alt: "Projet Cité RASSOUL VDN 3 à Dakar",
    href: "/nos-projets/cite-rassoul-vdn-3/",
  },
  {
    id: "historique-calacatta",
    title: "Résidence CALACATTA · RASSOUL",
    location: "Ouest Foire, VDN · Dakar",
    caption: "Réalisation RASSOUL sur la VDN offrant des volumes lumineux et des finitions en marbre.",
    // TODO: remplacer par la photo réelle du site/bâtiment Résidence CALACATTA dès réception
    image: "/images/realisation-salon.png",
    alt: "Projet Résidence CALACATTA par RASSOUL à Dakar",
    href: "/nos-projets/calacatta/",
  },
  {
    id: "historique-onyx",
    title: "Résidence ONYX · RASSOUL",
    location: "Mermoz, Dakar",
    caption: "Façade réelle du bâtiment ONYX au cœur de Mermoz, en phase de finitions haut standing.",
    image: "/images/onyx/onyx-facade.jpg",
    alt: "Façade réelle de la Résidence ONYX par RASSOUL à Mermoz, Dakar",
    href: "/nos-projets/onyx/",
  },
] as const

export const chantierSteps = [
  {
    id: "step-terrassement",
    step: "01",
    shortLabel: "Terrassement",
    title: "Terrassement & préparation du terrain",
    caption: "Excavation complète et sécurisation de l’emprise foncière à Mermoz avant le démarrage des fondations.",
    image: "/images/chantiers/chantier-2.jpg",
    alt: "Terrassement et excavation du chantier RASSOUL Building à Mermoz",
  },
  {
    id: "step-ferraillage",
    step: "02",
    shortLabel: "Ferraillage",
    title: "Ferraillage du radier général",
    caption: "Pose d’un double treillis d’armatures d’acier haute densité sur toute la surface des fondations.",
    image: "/images/chantiers/chantier-1.jpg",
    alt: "Équipes posant le ferraillage dense du radier général sur le chantier RASSOUL",
  },
  {
    id: "step-coulage",
    step: "03",
    shortLabel: "Coulage béton",
    title: "Coulage continu par pompe à béton",
    caption: "Mobilisation des moyens lourds et des équipes pour garantir l’homogénéité structurelle de la dalle de fondation.",
    image: "/images/chantiers/chantier-3.jpg",
    alt: "Camion pompe à béton en action sur le chantier RASSOUL Building",
  },
  {
    id: "step-radier",
    step: "04",
    shortLabel: "Radier coulé",
    title: "Radier coulé & amorces de poteaux",
    caption: "Contrôle technique sur site du radier coulé et des attentes d’armatures avant l’élévation.",
    image: "/images/chantiers/chantier-4.jpg",
    alt: "Radier général en béton fraîchement coulé contrôlé par les équipes sur site",
  },
  {
    id: "step-gros-oeuvre",
    step: "05",
    shortLabel: "Gros œuvre",
    title: "Élévation de la structure R+8",
    caption: "Montée complète des planchers, voiles et balcons avec grue sur le chantier de Mermoz.",
    image: "/images/chantiers/chantier-5.jpg",
    alt: "Élévation gros œuvre R+8 du chantier RASSOUL Building à Mermoz avec grue",
  },
  {
    id: "step-facade",
    step: "06",
    shortLabel: "Façade actuelle",
    title: "Façades enduites & finitions en cours",
    caption: "Bâtiment ONYX dans son état actuel, avec pose des menuiseries et finitions intérieures en pierre et marbre.",
    image: "/images/onyx/onyx-facade.jpg",
    alt: "Façade réelle actuelle du bâtiment ONYX par RASSOUL à Mermoz",
  },
] as const

export const realizationCategories = [
  "Toutes",
  "Espaces de vie",
  "Cuisines & Finitions",
  "Terrasses & Vues",
  "Chantiers",
] as const

export type RealizationCategory = (typeof realizationCategories)[number]

export type RealizationItem = {
  id: string
  title: string
  category: Exclude<RealizationCategory, "Toutes">
  location: string
  tag: string
  image: string
  alt: string
  caption: string
  featured?: boolean
}

export const realizations: RealizationItem[] = [
  {
    id: "salon-marbre-dakar",
    title: "Grand salon d’apparat en marbre & claustra bois",
    category: "Espaces de vie",
    location: "Dakar, Sénégal",
    tag: "Réalisation livrée",
    image: "/images/realisation-salon.png",
    alt: "Grand salon contemporain livré par RASSOUL Building avec sol et mur TV en marbre veiné, faux plafond lumineux et claustra bois",
    caption: "Sol et mur d’accent en marbre veiné grand format, faux plafonds architecturaux à gorges LED chaleureuses et claustra en bois naturel.",
    featured: true,
  },
  {
    id: "onyx-sejour-mermoz",
    title: "Grand séjour double baie, Projet ONYX",
    category: "Espaces de vie",
    location: "Mermoz, Dakar",
    tag: "Projet ONYX",
    image: "/images/onyx/onyx-int-6.jpg",
    alt: "Grand séjour lumineux à double baie vitrée du Projet ONYX à Mermoz",
    caption: "Volumes généreux baignés de lumière, sol pierre grand format, faux plafond architectural et double ouverture sur terrasse.",
  },
  {
    id: "onyx-double-vasque",
    title: "Salle d’eau double vasque en pierre, ONYX",
    category: "Cuisines & Finitions",
    location: "Mermoz, Dakar",
    tag: "Projet ONYX",
    image: "/images/onyx/onyx-int-8.jpg",
    alt: "Salle d’eau double vasque monolithique en pierre naturelle du Projet ONYX",
    caption: "Double vasque suspendue en pierre naturelle travertin, robinetterie encastrée et carreaux grand format pleine hauteur.",
  },
  {
    id: "cuisine-contemporaine-dakar",
    title: "Cuisine îlot noyer, marbre & lumière dorée",
    category: "Cuisines & Finitions",
    location: "Dakar, Sénégal",
    tag: "Second œuvre livré",
    image: "/images/second-oeuvre-2.jpg",
    alt: "Cuisine haut de gamme livrée par RASSOUL Building avec îlot bois noyer, marbre noir, vitrine rétroéclairée et gorges LED dorées",
    caption: "Îlot central en bois noyer et marbre noir, vitrine rétroéclairée, faux plafond à gorges lumineuses dorées et sol en marbre Calacatta.",
  },
  {
    id: "cuisine-calacatta-dakar",
    title: "Cuisine équipée en U & marbre Calacatta",
    category: "Cuisines & Finitions",
    location: "Dakar, Sénégal",
    tag: "Second œuvre livré",
    image: "/images/second-oeuvre-1.jpg",
    alt: "Cuisine équipée en U livrée par RASSOUL Building avec sol et crédence en marbre veiné Calacatta",
    caption: "Aménagement en U aux lignes épurées, électroménager encastré, crédence et carrelage grand format en marbre Calacatta veiné.",
  },
  {
    id: "onyx-mur-marbre",
    title: "Pièce de vie & mur marbre veiné, ONYX",
    category: "Espaces de vie",
    location: "Mermoz, Dakar",
    tag: "Projet ONYX",
    image: "/images/onyx/onyx-int-2.jpg",
    alt: "Pièce de vie avec mur en marbre veiné et niche encastrée dans la résidence ONYX",
    caption: "Mur d’accent en marbre veiné, niche murale architecturale et menuiserie aluminium teinte bronze.",
  },
  {
    id: "terrasse-panoramique-dakar",
    title: "Terrasse filante & garde-corps bois-métal",
    category: "Terrasses & Vues",
    location: "Dakar, Sénégal",
    tag: "Réalisation livrée",
    image: "/images/realisation-terrasse.png",
    alt: "Large terrasse panoramique livrée par RASSOUL Building avec baies vitrées aluminium et garde-corps à main courante bois",
    caption: "Balcon filant généreux ouvert sur Dakar, baies vitrées coulissantes toute hauteur et garde-corps métallique couronné d’une main courante en bois.",
  },
  {
    id: "chantier-ferraillage-mermoz",
    title: "Ferraillage du radier général, Mermoz",
    category: "Chantiers",
    location: "Mermoz, Dakar",
    tag: "Suivi gros œuvre",
    image: "/images/chantiers/chantier-1.jpg",
    alt: "Ferraillage haute densité des fondations sur le chantier RASSOUL à Mermoz",
    caption: "Préparation rigoureuse des armatures d’acier du radier général par les équipes terrain RASSOUL Building.",
  },
  {
    id: "chantier-elevation-mermoz",
    title: "Élévation gros œuvre R+8, Projet ONYX",
    category: "Chantiers",
    location: "Mermoz, Dakar",
    tag: "Suivi gros œuvre",
    image: "/images/chantiers/chantier-5.jpg",
    alt: "Structure R+8 en élévation avec grue sur le chantier RASSOUL Building à Mermoz",
    caption: "Avancement de la structure porteuse et des niveaux de la résidence ONYX à Mermoz.",
  },
  {
    id: "chantier-radier-coule",
    title: "Radier coulé & contrôle technique sur site",
    category: "Chantiers",
    location: "Mermoz, Dakar",
    tag: "Suivi gros œuvre",
    image: "/images/chantiers/chantier-4.jpg",
    alt: "Radier général coulé et contrôlé sur le chantier RASSOUL Building",
    caption: "Dalle de fondation coulée et vérifiée avec amorces de poteaux prêtes pour l’élévation.",
  },
]

export type Activity = (typeof activities)[number]
export type Project = (typeof projects)[number]
