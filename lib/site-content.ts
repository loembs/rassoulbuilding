export const siteInfo = {
  name: "Rassoul Building",
  tagline: "L’excellence immobilière au Sénégal",
  founded: "2001",
  phonePrimary: "+221 77 865 48 48",
  phonePrimaryHref: "tel:+221778654848",
  phoneSecondary: "+221 76 600 18 67",
  phoneSecondaryHref: "tel:+221766001867",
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

export const keyStats = [
  { value: "2001", label: "Ancrage au Sénégal", detail: "Plus de 20 ans d’expertise bâtiment & immobilier" },
  { value: "03", label: "Adresses à Dakar", detail: "Mermoz · Ouest Foire VDN · VDN 3" },
  { value: "05", label: "Métiers intégrés", detail: "De la conception foncière au syndic de copropriété" },
  { value: "100 %", label: "Clés en main", detail: "Finitions haut de gamme & suivi transparent" },
] as const

export const activities = [
  {
    slug: "promotion-immobiliere-partenariat",
    title: "Promotion immobilière & partenariat",
    shortTitle: "Promotion immobilière",
    label: "Concevoir & investir",
    image: "/images/promotion.webp",
    imageAlt: "Résidence contemporaine signée Rassoul Building au Sénégal",
    teaser: "Des résidences haut de gamme et des partenariats fonciers sur mesure, pensés pour valoriser votre patrimoine à Dakar.",
    lead: "Que vous souhaitiez investir dans un bien locatif rentable ou acquérir votre résidence familiale au Sénégal, nous concevons des programmes durables à forte valeur patrimoniale.",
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
          "Propriétaire foncier ou investisseur, bâtissez avec Rassoul Building un avenir prometteur. Forts de notre expérience terrain depuis 2001, nous structurons des partenariats clairs, équitables et sécurisés juridiquement pour révéler tout le potentiel de vos terrains.",
          "Votre résidence est bien plus qu’un actif immobilier : c’est un cadre de vie durable où se construisent des souvenirs. Faites de Rassoul Building votre partenaire de confiance au Sénégal.",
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
    imageAlt: "Façade contemporaine et accompagnement d’acquisition immobilière à Dakar",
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
    image: "/images/realisation-salon.png",
    imageAlt: "Salon livré par Rassoul Building avec sol en marbre veiné, faux plafond lumineux et claustra bois",
    teaser: "Marbre grand format, menuiseries sur mesure, cuisines équipées et éclairages architecturaux réalisés avec rigueur.",
    lead: "Les finitions font toute la différence entre un bâtiment ordinaire et une adresse d’exception. Confiez votre second œuvre à une équipe née dans la maîtrise des matériaux nobles.",
    highlights: ["Marbre & revêtements grand format", "Cuisines équipées & plans granit", "Faux plafonds LED, menuiserie & sanitaires premium"],
    sections: [
      {
        heading: "Des finitions livrées au millimètre",
        paragraphs: [
          "Issus de la distribution de matériaux de construction depuis 2001, nous possédons une connaissance intime de la durabilité, de l’esthétique et de la mise en œuvre de chaque revêtement.",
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
    imageAlt: "Vue panoramique urbaine et gestion patrimoniale de résidences à Dakar",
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
    slug: "onyx",
    name: "ONYX",
    status: "Résidence signature",
    district: "Mermoz",
    label: "Résidence signature · Mermoz",
    image: "/images/onyx-building.webp",
    imageAlt: "Résidence ONYX by Rassoul à Mermoz, Dakar",
    location: "Mermoz, Dakar",
    subtitle: "Le luxe d’une villa en hauteur au cœur de Mermoz.",
    cardDescription: "Une copropriété intimiste de très haut standing avec appartements F4 et F5 aux volumes généreux, à deux pas d’Auchan, KFC et Pathé Cinéma.",
    lead: "Découvrez le privilège d’une villa en hauteur dans une résidence d’exception, idéalement située à Mermoz, à deux pas du centre commercial Auchan, de KFC et du Pathé Cinéma.",
    paragraphs: [
      "Répartie sur une architecture élancée aux façades marron profond et verre, la résidence ONYX propose de somptueux appartements F4 et F5 (jusqu’à 290 m² par palier), conjuguant vues dégagées, lumière naturelle et intimité absolue.",
      "Pensée comme une copropriété confidentielle et sécurisée, chaque prestation (double cuisine équipée, jacuzzi, salle fitness, groupe électrogène et syndic intégré) a été conçue pour un art de vivre sans compromis à Dakar.",
    ],
    highlights: [
      { value: "R+8 / 10", label: "Niveaux d’architecture" },
      { value: "F4 & F5", label: "Appartements d’exception" },
      { value: "290 m²", label: "Volumes jusqu’à par palier" },
    ],
    facts: ["Mermoz, Dakar", "Appartements F4 & F5", "Copropriété intimiste", "Livraison & prestations haut standing"],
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
      "Syndic de copropriété Rassoul",
    ],
    gallery: [
      {
        src: "/images/residence-detail.jpg",
        title: "Hall & espace ONYX by Rassoul",
        caption: "Alliance du bois noyer, du marbre rétroéclairé et des lignes contemporaines.",
      },
      {
        src: "/images/realisation-salon.png",
        title: "Espace de réception livré",
        caption: "Marbre grand format, plafonds lumineux à gorges LED et claustra bois.",
      },
      {
        src: "/images/realisation-cuisine.png",
        title: "Cuisine aménagée & finitions",
        caption: "Plan de travail en granit noir, crédence mosaïque et équipements modernes.",
      },
    ],
  },
  {
    slug: "calacatta",
    name: "Calacatta",
    status: "Programme phare",
    district: "Ouest Foire · VDN",
    label: "Programme immobilier · Ouest Foire",
    image: "/images/calacatta.webp",
    imageAlt: "Résidence contemporaine Calacatta à Ouest Foire VDN, Dakar",
    location: "Ouest Foire, VDN · Dakar",
    subtitle: "Des panoramas rares sur les grands horizons de Dakar.",
    cardDescription: "Un immeuble contemporain de 8 étages sur l’axe VDN, du F3 au penthouse Duplex 435 m², avec vue sur la Renaissance, les Mamelles et l’océan.",
    lead: "Au cœur de l’axe stratégique de la VDN à Ouest Foire, la résidence Calacatta marie élégance architecturale, volumes familiaux et vue dégagée sur Dakar.",
    paragraphs: [
      "Implantée à côté de l’hypermarché Exclusive, cette résidence de 8 étages bénéficie d’une position dominante offrant des perspectives remarquables sur le Monument de la Renaissance, le phare des Mamelles et l’océan Atlantique.",
      "Du F3 optimisé de 96 m² au spectaculaire penthouse Duplex de 435 m², chaque configuration privilégie la fluidité des espaces de réception, le confort des suites parentales et la double cuisine européenne et africaine.",
    ],
    highlights: [
      { value: "8 étages", label: "Position dominante VDN" },
      { value: "F3 au Duplex", label: "4 configurations" },
      { value: "96 à 435 m²", label: "Surfaces généreuses" },
    ],
    facts: ["Ouest Foire · VDN", "Immeuble de 8 étages", "Du F3 au Duplex 435 m²", "Vue Renaissance, Mamelles & Mer"],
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
    slug: "cite-rassoul-vdn-3",
    name: "Cité Rassoul VDN 3",
    status: "Développement VDN 3",
    district: "VDN 3",
    label: "Programme immobilier · VDN 3",
    image: "/images/realisation-terrasse.png",
    imageAlt: "Terrasse panoramique d’une résidence Rassoul Building sur l’axe VDN à Dakar",
    location: "VDN 3 · Dakar",
    subtitle: "Une adresse d’avenir sur le nouvel axe résidentiel de Dakar.",
    cardDescription: "Un programme immobilier Rassoul Building pensé pour conjuguer accessibilité, confort moderne et valorisation patrimoniale sur la VDN 3.",
    lead: "Découvrez Cité Rassoul VDN 3 : un développement résidentiel stratégiquement positionné sur l’axe d’avenir de la VDN 3 à Dakar.",
    paragraphs: [
      "Le programme Cité Rassoul VDN 3 s’inscrit dans la vision de long terme de Rassoul Building : anticiper les quartiers porteurs de Dakar et y bâtir des résidences pérennes aux standards de qualité exigeants.",
      "Pour recevoir le dossier de présentation, consulter les typologies disponibles et découvrir les conditions de réservation, notre équipe commerciale vous accompagne personnellement.",
    ],
    highlights: [
      { value: "VDN 3", label: "Axe en plein essor" },
      { value: "Dakar", label: "Accessibilité rapide" },
      { value: "Sur dossier", label: "Disponibilités & plans" },
    ],
    facts: ["VDN 3 · Dakar", "Quartier en pleine valorisation", "Renseignements & plans sur demande"],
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

export const realizationCategories = [
  "Toutes",
  "Espaces de vie",
  "Cuisines & Finitions",
  "Terrasses & Vues",
  "Architecture",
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
    alt: "Grand salon contemporain livré par Rassoul Building avec sol et mur TV en marbre veiné, faux plafond lumineux et claustra bois",
    caption: "Sol et mur d’accent en marbre veiné grand format, faux plafonds architecturaux à gorges LED chaleureuses et claustra en bois naturel.",
    featured: true,
  },
  {
    id: "cuisine-contemporaine-dakar",
    title: "Cuisine contemporaine équipée & granit noir",
    category: "Cuisines & Finitions",
    location: "Dakar, Sénégal",
    tag: "Second œuvre livré",
    image: "/images/realisation-cuisine.png",
    alt: "Cuisine moderne livrée par Rassoul Building avec plan de travail en granit noir, crédence mosaïque et hotte inclinée",
    caption: "Plan de travail en granit noir poli, crédence mosaïque géométrique, hotte inclinée noire, menuiserie aluminium et sol effet marbre.",
  },
  {
    id: "terrasse-panoramique-dakar",
    title: "Terrasse filante & garde-corps bois-métal",
    category: "Terrasses & Vues",
    location: "Dakar, Sénégal",
    tag: "Réalisation livrée",
    image: "/images/realisation-terrasse.png",
    alt: "Large terrasse panoramique livrée par Rassoul Building avec baies vitrées aluminium et garde-corps à main courante bois",
    caption: "Balcon filant généreux ouvert sur Dakar, baies vitrées coulissantes toute hauteur et garde-corps métallique couronné d’une main courante en bois.",
  },
  {
    id: "hall-onyx-mermoz",
    title: "Espace d’accueil & salon ONYX by Rassoul",
    category: "Espaces de vie",
    location: "Mermoz, Dakar",
    tag: "Intérieur signature",
    image: "/images/residence-detail.jpg",
    alt: "Espace d’accueil ONYX by Rassoul en bois noyer, marbre rétroéclairé et brique apparente",
    caption: "Un accueil pensé autour des codes de la maison : panneaux en bois noyer profond, marbre beige rétroéclairé et brique chaleureuse.",
  },
  {
    id: "salon-noyer-dore",
    title: "Salon contemporain, menuiserie noyer & lumière dorée",
    category: "Cuisines & Finitions",
    location: "Dakar, Sénégal",
    tag: "Finitions sur mesure",
    image: "/images/residence-interior.jpg",
    alt: "Salon contemporain aux boiseries noyer chaleureuses, niches éclairées et lustre doré",
    caption: "Portes coulissantes toute hauteur en bois noble, niches décoratives rétroéclairées et suspension sculpturale dorée.",
  },
  {
    id: "facade-onyx-mermoz",
    title: "Architecture verticale, Résidence ONYX",
    category: "Architecture",
    location: "Mermoz, Dakar",
    tag: "Programme signature",
    image: "/images/onyx-building.webp",
    alt: "Façade de la résidence ONYX by Rassoul à Mermoz, Dakar",
    caption: "Signature architecturale reconnaissable à Mermoz : colonne verticale marron profond, balcons vitrés et soubassement en pierre naturelle.",
  },
  {
    id: "facade-calacatta-vdn",
    title: "Élévation pierre & verre, Résidence Calacatta",
    category: "Architecture",
    location: "Ouest Foire · VDN",
    tag: "Programme phare",
    image: "/images/calacatta.webp",
    alt: "Façade contemporaine de la résidence Calacatta à Ouest Foire VDN",
    caption: "Parement central en pierre naturelle, garde-corps vitrés et couronnement penthouse aux touches bois et bronze foncé.",
  },
]

export const senegalPillars = [
  {
    number: "01",
    title: "Sécurité foncière & notariale",
    description: "Chaque programme repose sur un cadre juridique vérifié et un accompagnement clair devant notaire, de la réservation à l’acte définitif.",
  },
  {
    number: "02",
    title: "Accompagnement dédié à la diaspora",
    description: "Visites vidéo, points d’avancement réguliers en images, interlocuteur unique sur WhatsApp et coordination fluide à distance depuis l’Europe, l’Amérique ou l’Afrique.",
  },
  {
    number: "03",
    title: "Financement & partenaires bancaires",
    description: "Mise en relation directe avec notre réseau de partenaires bancaires au Sénégal pour structurer sereinement votre acquisition résidentielle ou locative.",
  },
  {
    number: "04",
    title: "Rendement & syndic pérenne",
    description: "Grâce à notre pôle gestion immobilière et syndic intégré, votre bien reste entretenu, sécurisé et valorisé sur le long terme à Dakar.",
  },
] as const

export const brandValues = [
  {
    number: "01",
    title: "Intégrité",
    description: "Des engagements clairs sur les délais, les surfaces, les matériaux et les prix, tenus avec transparence à chaque étape.",
  },
  {
    number: "02",
    title: "Respect du client",
    description: "Une écoute attentive et un conseil sincère pour concevoir des réponses immobilières réellement alignées sur votre projet de vie.",
  },
  {
    number: "03",
    title: "Culte de l’excellence",
    description: "L’obsession du détail, de la solidité structurelle jusqu’aux finitions visibles : marbre, boiseries, lumières et confort acoustique.",
  },
] as const

export type Activity = (typeof activities)[number]
export type Project = (typeof projects)[number]
