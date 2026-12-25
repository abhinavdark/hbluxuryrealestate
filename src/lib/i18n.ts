import type { Locale, PropertyCategory } from "./types";

export interface Dictionary {
  nav: {
    properties: string;
    regions: string;
    services: string;
    about: string;
    sell: string;
    contact: string;
    bookViewing: string;
    menu: string;
    close: string;
  };
  hero: {
    headline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    featuredLabel: string;
    exploreResidence: string;
    scrollCue: string;
  };
  home: {
    remarkableTitle: string;
    remarkableIntro: string;
    viewAll: string;
    manifestoTitle: string;
    manifestoBody: string;
    manifestoSecondary: string;
    manifestoCta: string;
    regionsTitle: string;
    regionsIntro: string;
    viewRegion: string;
    kineticLine1: string;
    kineticLine2: string;
    advisoryTitle: string;
    advisoryIntro: string;
    advisoryPlotsLabel: string;
    advisoryEstatesLabel: string;
    advisoryOffMarketLabel: string;
    advisoryOffMarketTitle: string;
    advisoryOffMarketBody: string;
    advisoryOffMarketCta: string;
    officeTitle: string;
    officeIntro: string;
    officeAddressLabel: string;
    officePhoneLabel: string;
    officeEmailLabel: string;
    officeHoursLabel: string;
    officeSellerCta: string;
    officeContactCta: string;
    whatsappDirect: string;
  };
  catalogue: {
    title: string;
    intro: string;
    searchPlaceholder: string;
    regionFilter: string;
    typeFilter: string;
    priceFilter: string;
    bedsFilter: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceDesc: string;
    sortPriceAsc: string;
    sortBedsDesc: string;
    allRegions: string;
    allTypes: string;
    anyPrice: string;
    anyBeds: string;
    clearFilters: string;
    resultsCount: string;
    loadMore: string;
    noResultsTitle: string;
    noResultsBody: string;
    filtersButton: string;
    applyFilters: string;
    categories: Record<PropertyCategory | "all", string>;
    priceOnRequest: string;
    perMonth: string;
    bedsShort: string;
    bathsShort: string;
    sqm: string;
  };
  detail: {
    backToCatalogue: string;
    openGallery: string;
    price: string;
    bedrooms: string;
    bathrooms: string;
    interiorArea: string;
    plotArea: string;
    reference: string;
    condition: string;
    overview: string;
    highlights: string;
    locationNoteTitle: string;
    locationNoteBody: string;
    enquiryTitle: string;
    enquirySubtitle: string;
    enquireWhatsapp: string;
    enquireEmail: string;
    requestDossier: string;
    relatedTitle: string;
    sourceListing: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  pages: {
    regionsTitle: string;
    regionsIntro: string;
    servicesTitle: string;
    servicesIntro: string;
    aboutTitle: string;
    aboutIntro: string;
    sellTitle: string;
    sellIntro: string;
    contactTitle: string;
    contactIntro: string;
    privacyTitle: string;
    privacyIntro: string;
  };
  form: {
    name: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
    submit: string;
    requiredError: string;
    emailError: string;
    pendingNoticeTitle: string;
    pendingNoticeBody: string;
    sendViaEmail: string;
    sendViaWhatsapp: string;
  };
  footer: {
    tagline: string;
    navigation: string;
    regions: string;
    office: string;
    legal: string;
    privacy: string;
    complaints: string;
    dispute: string;
    rights: string;
  };
}

const en: Dictionary = {
  nav: {
    properties: "Residences",
    regions: "Regions",
    services: "Advisory",
    about: "Private Office",
    sell: "Sell",
    contact: "Contact",
    bookViewing: "Book a Private Viewing",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    headline: "Prime Portuguese residences represented with quiet precision across Sintra, Cascais, Lisbon and the Atlantic coast.",
    ctaPrimary: "View Collection",
    ctaSecondary: "Private Advisory",
    featuredLabel: "Featured Residence",
    exploreResidence: "Explore Residence",
    scrollCue: "Scroll",
  },
  home: {
    remarkableTitle: "Remarkable Residences",
    remarkableIntro: "Selected homes across Portugal's most enduring coastal, historic and woodland enclaves.",
    viewAll: "View full catalogue",
    manifestoTitle: "A different perspective on private brokerage.",
    manifestoBody: "HB Luxury Real Estate operates as a focused advisory for prime residential and investment property in Portugal. From selection and discreet negotiation to legal, tax and banking coordination, every stage is guided directly from our Sintra office.",
    manifestoSecondary: "Working in close cooperation with associated offices internationally across Lisbon, Cascais, Estoril, Sintra, Ericeira, Costa do Alentejo and the Algarve.",
    manifestoCta: "About the private office",
    regionsTitle: "Portugal's Prime Enclaves",
    regionsIntro: "Each region carries its own light, topography and architectural rhythm.",
    viewRegion: "Explore region",
    kineticLine1: "Architecture · Discretion · Long-Term Value ·",
    kineticLine2: "Beloura Office Park, Sintra · AMI 18333 ·",
    advisoryTitle: "Land, Estates & Private Mandates",
    advisoryIntro: "Beyond active residences, we advise on approved development plots, historic quintas, hospitality assets and discreet off-market acquisitions.",
    advisoryPlotsLabel: "Approved Project",
    advisoryEstatesLabel: "Historic & Vineyard Estate",
    advisoryOffMarketLabel: "Private Desk",
    advisoryOffMarketTitle: "Off-market representation",
    advisoryOffMarketBody: "A portion of our portfolio is never published online. Share your brief directly with Heloísa Baleia for confidential introductions.",
    advisoryOffMarketCta: "Request confidential brief",
    officeTitle: "Visit the Private Office",
    officeIntro: "Meetings take place by private appointment in Sintra or directly on site across the coast and Lisbon.",
    officeAddressLabel: "Address",
    officePhoneLabel: "Telephone",
    officeEmailLabel: "Email",
    officeHoursLabel: "Consultations",
    officeSellerCta: "Request a valuation",
    officeContactCta: "Arrange an appointment",
    whatsappDirect: "WhatsApp direct",
  },
  catalogue: {
    title: "Curated Collection",
    intro: "A live selection of residences, estates and approved development plots represented by HB Luxury Real Estate.",
    searchPlaceholder: "Search by keyword, enclave or reference (e.g. HB0815)",
    regionFilter: "Region",
    typeFilter: "Property type",
    priceFilter: "Price ceiling",
    bedsFilter: "Bedrooms",
    sortLabel: "Sort by",
    sortFeatured: "Featured order",
    sortPriceDesc: "Price: high to low",
    sortPriceAsc: "Price: low to high",
    sortBedsDesc: "Bedrooms: most first",
    allRegions: "All regions",
    allTypes: "All types",
    anyPrice: "Any price",
    anyBeds: "Any bedrooms",
    clearFilters: "Clear filters",
    resultsCount: "residences",
    loadMore: "Load more residences",
    noResultsTitle: "No residences match those filters",
    noResultsBody: "Broaden your region or price ceiling, or contact our private desk for unlisted opportunities.",
    filtersButton: "Filters",
    applyFilters: "Show results",
    categories: {
      all: "All",
      villa: "Villas",
      penthouse: "Penthouses",
      apartment: "Apartments",
      estate: "Estates & Quintas",
      land: "Land & Projects",
    },
    priceOnRequest: "Price on request",
    perMonth: "/ month",
    bedsShort: "Beds",
    bathsShort: "Baths",
    sqm: "m²",
  },
  detail: {
    backToCatalogue: "Back to collection",
    openGallery: "Open gallery",
    price: "Asking price",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    interiorArea: "Interior area",
    plotArea: "Plot / terrace",
    reference: "Reference",
    condition: "Condition",
    overview: "Architectural Overview",
    highlights: "Key Highlights",
    locationNoteTitle: "Location privacy",
    locationNoteBody: "Exact street addresses are shared privately upon viewing confirmation to protect owner confidentiality.",
    enquiryTitle: "Private Enquiry Desk",
    enquirySubtitle: "Speak directly with our advisory team regarding availability, floor plans or a private tour.",
    enquireWhatsapp: "Enquire via WhatsApp",
    enquireEmail: "Send email enquiry",
    requestDossier: "Request full dossier",
    relatedTitle: "Further Residences",
    sourceListing: "View live reference",
    closeLightbox: "Close gallery",
    prevPhoto: "Previous photograph",
    nextPhoto: "Next photograph",
  },
  pages: {
    regionsTitle: "Regions",
    regionsIntro: "From Sintra's granite ridges and Cascais's coastline to Lisbon's historic hills, Ericeira's cliffs, Comporta and the Algarve.",
    servicesTitle: "Advisory Services",
    servicesIntro: "End-to-end private brokerage, valuation, construction oversight and relocation guidance across Portugal.",
    aboutTitle: "HB Luxury Real Estate",
    aboutIntro: "A focused Portuguese brokerage dedicated to prime residential homes and investment assets, licensed under AMI 18333.",
    sellTitle: "Sell with HB Luxury",
    sellIntro: "Confidential valuation, international buyer reach and direct representation for owners of exceptional Portuguese properties.",
    contactTitle: "Contact",
    contactIntro: "Connect directly with our Beloura Office Park desk in Sintra to arrange a confidential consultation or viewing.",
    privacyTitle: "Privacy & Legal Notice",
    privacyIntro: "How HB Luxury Real Estate handles enquiries, GDPR rights and regulatory consumer disclosures in Portugal.",
  },
  form: {
    name: "Full name",
    email: "Email address",
    phone: "Telephone / WhatsApp",
    interest: "Subject",
    message: "Brief or enquiry details",
    submit: "Prepare enquiry",
    requiredError: "Please enter your name and message.",
    emailError: "Please enter a valid email address.",
    pendingNoticeTitle: "Direct dispatch ready",
    pendingNoticeBody: "This preview does not submit to a background CRM endpoint. Your validated message is ready to send directly via email or WhatsApp.",
    sendViaEmail: "Open in Email",
    sendViaWhatsapp: "Send on WhatsApp",
  },
  footer: {
    tagline: "Prime Portuguese residences and investment advisory.",
    navigation: "Explore",
    regions: "Regions",
    office: "Private Office",
    legal: "Regulatory",
    privacy: "Privacy & GDPR",
    complaints: "Online Complaints Book",
    dispute: "Alternative Dispute Resolution",
    rights: "All rights reserved.",
  },
};

const pt: Dictionary = {
  ...en,
  nav: {
    properties: "Imóveis",
    regions: "Regiões",
    services: "Serviços",
    about: "Escritório",
    sell: "Vender",
    contact: "Contactos",
    bookViewing: "Agendar Visita Privada",
    menu: "Menu",
    close: "Fechar",
  },
  hero: {
    headline: "Residências prime em Portugal representadas com discrição e rigor em Sintra, Cascais, Lisboa e na costa atlântica.",
    ctaPrimary: "Explorar Coleção",
    ctaSecondary: "Consultoria Privada",
    featuredLabel: "Residência em Destaque",
    exploreResidence: "Ver Residência",
    scrollCue: "Deslizar",
  },
  home: {
    ...en.home,
    remarkableTitle: "Residências de Referência",
    remarkableIntro: "Seleção criteriosa nas zonas costeiras, históricas e naturais mais prestigiadas de Portugal.",
    viewAll: "Ver todo o portfólio",
    manifestoTitle: "Uma perspetiva distinta na mediação prime.",
    manifestoBody: "A HB Luxury Real Estate dedica-se ao segmento Prime de habitação e investimento em Portugal. Acompanhamos cada cliente na seleção, negociação confidencial e coordenação jurídica, tributária e bancária diretamente a partir do nosso escritório em Sintra.",
    manifestoSecondary: "Em estreita cooperação com escritórios associados a nível internacional em Lisboa, Cascais, Estoril, Sintra, Ericeira, Costa do Alentejo e Algarve.",
    manifestoCta: "Sobre o escritório",
    regionsTitle: "Enclaves Prime de Portugal",
    regionsIntro: "Cada região possui uma luz própria, topografia singular e identidade arquitetónica.",
    viewRegion: "Explorar região",
    kineticLine1: "Arquitetura · Discrição · Valor Duradouro ·",
    kineticLine2: "Beloura Office Park, Sintra · AMI 18333 ·",
    advisoryTitle: "Terrenos, Quintas & Mandatos Privados",
    advisoryIntro: "Além de residências ativas, assessoramos terrenos com projeto aprovado, quintas históricas, ativos turísticos e aquisições confidenciais fora de mercado.",
    advisoryPlotsLabel: "Projeto Aprovado",
    advisoryEstatesLabel: "Quinta & Património",
    advisoryOffMarketLabel: "Acesso Reservado",
    advisoryOffMarketTitle: "Representação off-market",
    advisoryOffMarketBody: "Parte do nosso portfólio permanece fora de publicação online. Partilhe o seu perfil de procura diretamente com Heloísa Baleia.",
    advisoryOffMarketCta: "Pedir portfólio reservado",
    officeTitle: "Visite o Nosso Escritório",
    officeIntro: "Reuniões realizadas por marcação prévia em Sintra ou diretamente no local em Lisboa e na linha costeira.",
    officeAddressLabel: "Morada",
    officePhoneLabel: "Telefone",
    officeEmailLabel: "Email",
    officeHoursLabel: "Atendimento",
    officeSellerCta: "Pedir avaliação",
    officeContactCta: "Marcar reunião",
    whatsappDirect: "WhatsApp direto",
  },
  catalogue: {
    ...en.catalogue,
    title: "Coleção Selecionada",
    intro: "Seleção atual de residências, quintas e terrenos com projeto aprovado representados pela HB Luxury Real Estate.",
    searchPlaceholder: "Pesquisar por palavra-chave, zona ou referência (ex. HB0815)",
    regionFilter: "Região",
    typeFilter: "Tipologia",
    priceFilter: "Preço máximo",
    bedsFilter: "Quartos",
    sortLabel: "Ordenar por",
    sortFeatured: "Destaques",
    sortPriceDesc: "Preço: maior para menor",
    sortPriceAsc: "Preço: menor para maior",
    sortBedsDesc: "Quartos: mais primeiro",
    allRegions: "Todas as regiões",
    allTypes: "Todos os tipos",
    anyPrice: "Qualquer preço",
    anyBeds: "Qualquer tipologia",
    clearFilters: "Limpar filtros",
    resultsCount: "imóveis",
    loadMore: "Carregar mais imóveis",
    noResultsTitle: "Nenhum imóvel corresponde aos filtros",
    noResultsBody: "Ajuste a região ou o valor máximo, ou contacte-nos para oportunidades reservadas.",
    filtersButton: "Filtros",
    applyFilters: "Ver resultados",
    categories: {
      all: "Todos",
      villa: "Moradias",
      penthouse: "Penthouses",
      apartment: "Apartamentos",
      estate: "Quintas & Herdades",
      land: "Terrenos & Projetos",
    },
    priceOnRequest: "Preço sob consulta",
    perMonth: "/ mês",
    bedsShort: "Quartos",
    bathsShort: "WC",
    sqm: "m²",
  },
  detail: {
    ...en.detail,
    backToCatalogue: "Voltar à coleção",
    openGallery: "Abrir galeria",
    price: "Valor",
    bedrooms: "Quartos",
    bathrooms: "Casas de banho",
    interiorArea: "Área interior",
    plotArea: "Terreno / terraço",
    reference: "Referência",
    condition: "Estado",
    overview: "Descrição Arquitetónica",
    highlights: "Destaques",
    locationNoteTitle: "Privacidade da localização",
    locationNoteBody: "A morada exata é partilhada em privado após confirmação da visita para proteger a confidencialidade dos proprietários.",
    enquiryTitle: "Contacto Privado",
    enquirySubtitle: "Fale diretamente com a nossa equipa sobre disponibilidade, plantas ou visita privada.",
    enquireWhatsapp: "Contactar via WhatsApp",
    enquireEmail: "Enviar email",
    requestDossier: "Solicitar dossier",
    relatedTitle: "Outras Residências",
    sourceListing: "Ver referência original",
    closeLightbox: "Fechar galeria",
    prevPhoto: "Fotografia anterior",
    nextPhoto: "Fotografia seguinte",
  },
  pages: {
    regionsTitle: "Regiões",
    regionsIntro: "Da Serra de Sintra à costa de Cascais, colinas históricas de Lisboa, Ericeira, Comporta e Algarve.",
    servicesTitle: "Serviços de Consultoria",
    servicesIntro: "Mediação prime, avaliação, acompanhamento de obra e apoio completo ao investimento em Portugal.",
    aboutTitle: "HB Luxury Real Estate",
    aboutIntro: "Agência boutique portuguesa especializada no segmento prime residencial e de investimento, licença AMI 18333.",
    sellTitle: "Vender com a HB Luxury",
    sellIntro: "Avaliação confidencial, alcance internacional e representação direta para propriedades de exceção em Portugal.",
    contactTitle: "Contactos",
    contactIntro: "Fale diretamente com o nosso escritório no Beloura Office Park, em Sintra.",
    privacyTitle: "Privacidade e Informação Legal",
    privacyIntro: "Tratamento de dados, direitos RGPD e informação obrigatória ao consumidor em Portugal.",
  },
  form: {
    ...en.form,
    name: "Nome completo",
    email: "Endereço de email",
    phone: "Telefone / WhatsApp",
    interest: "Assunto",
    message: "Detalhes do pedido",
    submit: "Preparar mensagem",
    requiredError: "Indique o seu nome e a sua mensagem.",
    emailError: "Indique um endereço de email válido.",
    pendingNoticeTitle: "Pronto para envio direto",
    pendingNoticeBody: "Esta pré-visualização não submete dados para um CRM externo. A sua mensagem validada está pronta para enviar diretamente por email ou WhatsApp.",
    sendViaEmail: "Abrir no Email",
    sendViaWhatsapp: "Enviar por WhatsApp",
  },
  footer: {
    tagline: "Residências prime e consultoria de investimento em Portugal.",
    navigation: "Explorar",
    regions: "Regiões",
    office: "Escritório",
    legal: "Legal",
    privacy: "Privacidade & RGPD",
    complaints: "Livro de Reclamações",
    dispute: "Resolução Alternativa de Litígios",
    rights: "Todos os direitos reservados.",
  },
};

const fr: Dictionary = {
  ...en,
  nav: {
    properties: "Résidences",
    regions: "Régions",
    services: "Conseil",
    about: "Bureau Privé",
    sell: "Vendre",
    contact: "Contact",
    bookViewing: "Réserver une Visite",
    menu: "Menu",
    close: "Fermer",
  },
  hero: {
    headline: "Résidences portugaises d'exception représentées avec précision et discrétion à Sintra, Cascais, Lisbonne et sur la côte atlantique.",
    ctaPrimary: "Voir la Collection",
    ctaSecondary: "Conseil Privé",
    featuredLabel: "Résidence en Vedette",
    exploreResidence: "Découvrir",
    scrollCue: "Défiler",
  },
  home: {
    ...en.home,
    remarkableTitle: "Résidences Remarquables",
    remarkableIntro: "Une sélection choisie dans les enclaves côtières, historiques et naturelles les plus recherchées du Portugal.",
    viewAll: "Voir tout le catalogue",
    manifestoTitle: "Une approche singulière du courtage privé.",
    manifestoBody: "HB Luxury Real Estate intervient sur le segment Prime résidentiel et d'investissement au Portugal. De la sélection à la négociation confidentielle, jusqu'à la coordination juridique, fiscale et bancaire, chaque dossier est piloté depuis Sintra.",
    manifestoSecondary: "En coopération étroite avec des bureaux associés à l'international à Lisbonne, Cascais, Estoril, Sintra, Ericeira, Costa do Alentejo et Algarve.",
    manifestoCta: "À propos du bureau",
    regionsTitle: "Enclaves Prime du Portugal",
    regionsIntro: "Chaque territoire révèle une lumière, une topographie et une écriture architecturale propres.",
    viewRegion: "Explorer la région",
    advisoryTitle: "Terrains, Domaines & Mandats Privés",
    advisoryIntro: "Au-delà des résidences publiées, nous accompagnons les terrains avec projet approuvé, domaines historiques et acquisitions off-market.",
    advisoryOffMarketLabel: "Bureau Privé",
    advisoryOffMarketTitle: "Représentation off-market",
    advisoryOffMarketBody: "Une partie de notre portefeuille n'est jamais diffusée en ligne. Échangez confidentiellement avec Heloísa Baleia.",
    advisoryOffMarketCta: "Demander le dossier",
    officeTitle: "Visiter le Bureau Privé",
    officeIntro: "Rendez-vous privés à Sintra ou directement sur place à Lisbonne et sur le littoral.",
    officeSellerCta: "Estimer un bien",
    officeContactCta: "Prendre rendez-vous",
  },
  catalogue: {
    ...en.catalogue,
    title: "Collection Choisie",
    intro: "Sélection de résidences, domaines et terrains avec projet approuvé représentés par HB Luxury Real Estate.",
    allRegions: "Toutes les régions",
    allTypes: "Tous les types",
    clearFilters: "Réinitialiser",
    resultsCount: "résidences",
    loadMore: "Afficher plus",
    priceOnRequest: "Prix sur demande",
    categories: {
      all: "Tous",
      villa: "Villas",
      penthouse: "Penthouses",
      apartment: "Appartements",
      estate: "Domaines & Quintas",
      land: "Terrains & Projets",
    },
  },
  detail: {
    ...en.detail,
    backToCatalogue: "Retour à la collection",
    openGallery: "Ouvrir la galerie",
    overview: "Présentation Architecturale",
    highlights: "Points Clés",
    relatedTitle: "Autres Résidences",
    enquireWhatsapp: "Écrire sur WhatsApp",
    enquireEmail: "Envoyer un email",
  },
  pages: {
    regionsTitle: "Régions",
    regionsIntro: "De Sintra à Cascais, Lisbonne, Ericeira, Comporta et l'Algarve.",
    servicesTitle: "Services de Conseil",
    servicesIntro: "Courtage privé, estimation, suivi de chantier et accompagnement patrimonial au Portugal.",
    aboutTitle: "HB Luxury Real Estate",
    aboutIntro: "Agence boutique portugaise dédiée à l'immobilier prime et d'investissement, licence AMI 18333.",
    sellTitle: "Vendre avec HB Luxury",
    sellIntro: "Estimation confidentielle, diffusion internationale et représentation dédiée.",
    contactTitle: "Contact",
    contactIntro: "Contactez directement notre bureau de Beloura Office Park à Sintra.",
    privacyTitle: "Confidentialité & Mentions Légales",
    privacyIntro: "Gestion des données, droits RGPD et informations réglementaires au Portugal.",
  },
  footer: {
    ...en.footer,
    tagline: "Résidences prime et conseil en investissement au Portugal.",
    privacy: "Confidentialité & RGPD",
    rights: "Tous droits réservés.",
  },
};

const es: Dictionary = {
  ...en,
  nav: {
    properties: "Residencias",
    regions: "Regiones",
    services: "Asesoría",
    about: "Oficina Privada",
    sell: "Vender",
    contact: "Contacto",
    bookViewing: "Reservar Visita Privada",
    menu: "Menú",
    close: "Cerrar",
  },
  hero: {
    headline: "Residencias prime en Portugal representadas con discreción y rigor en Sintra, Cascais, Lisboa y la costa atlántica.",
    ctaPrimary: "Ver Colección",
    ctaSecondary: "Asesoría Privada",
    featuredLabel: "Residencia Destacada",
    exploreResidence: "Explorar",
    scrollCue: "Deslizar",
  },
  home: {
    ...en.home,
    remarkableTitle: "Residencias Singulares",
    remarkableIntro: "Selección cuidada en los enclaves costeros, históricos y naturales más consolidados de Portugal.",
    viewAll: "Ver todo el catálogo",
    manifestoTitle: "Una perspectiva distinta en intermediación prime.",
    manifestoBody: "HB Luxury Real Estate actúa como asesoría boutique para vivienda prime e inversión en Portugal. Desde la selección y negociación confidencial hasta la coordinación legal, fiscal y bancaria, cada operación se dirige desde Sintra.",
    manifestoSecondary: "En estrecha colaboración con oficinas asociadas internacionales en Lisboa, Cascais, Estoril, Sintra, Ericeira, Costa do Alentejo y Algarve.",
    manifestoCta: "Sobre la oficina",
    regionsTitle: "Enclaves Prime de Portugal",
    regionsIntro: "Cada región conserva una luz propia, topografía y lenguaje arquitectónico.",
    viewRegion: "Explorar región",
    advisoryTitle: "Terrenos, Fincas y Mandatos Privados",
    advisoryIntro: "Además de las residencias publicadas, asesoramos parcelas con proyecto aprobado, fincas históricas y adquisiciones off-market.",
    advisoryOffMarketLabel: "Mesa Privada",
    advisoryOffMarketTitle: "Representación off-market",
    advisoryOffMarketBody: "Parte de nuestra cartera nunca se publica online. Comparta su mandato de forma confidencial con Heloísa Baleia.",
    advisoryOffMarketCta: "Solicitar dossier",
    officeTitle: "Visite la Oficina Privada",
    officeIntro: "Atención con cita previa en Sintra o directamente en Lisboa y la costa.",
    officeSellerCta: "Solicitar valoración",
    officeContactCta: "Concertar cita",
  },
  catalogue: {
    ...en.catalogue,
    title: "Colección Seleccionada",
    intro: "Residencias, quintas y terrenos con proyecto aprobado representados por HB Luxury Real Estate.",
    allRegions: "Todas las regiones",
    allTypes: "Todos los tipos",
    clearFilters: "Limpiar filtros",
    resultsCount: "residencias",
    loadMore: "Cargar más",
    priceOnRequest: "Precio bajo consulta",
    categories: {
      all: "Todos",
      villa: "Villas",
      penthouse: "Áticos",
      apartment: "Apartamentos",
      estate: "Fincas y Quintas",
      land: "Parcelas y Proyectos",
    },
  },
  detail: {
    ...en.detail,
    backToCatalogue: "Volver a la colección",
    openGallery: "Abrir galería",
    overview: "Visión Arquitectónica",
    highlights: "Aspectos Clave",
    relatedTitle: "Otras Residencias",
    enquireWhatsapp: "Consultar por WhatsApp",
    enquireEmail: "Enviar correo",
  },
  pages: {
    regionsTitle: "Regiones",
    regionsIntro: "Desde Sintra y Cascais hasta Lisboa, Ericeira, Comporta y el Algarve.",
    servicesTitle: "Servicios de Asesoría",
    servicesIntro: "Intermediación prime, valoración, seguimiento de obra y acompañamiento legal en Portugal.",
    aboutTitle: "HB Luxury Real Estate",
    aboutIntro: "Agencia boutique portuguesa especializada en el segmento prime residencial e inversión, licencia AMI 18333.",
    sellTitle: "Vender con HB Luxury",
    sellIntro: "Valoración confidencial, alcance internacional y representación directa.",
    contactTitle: "Contacto",
    contactIntro: "Contacte directamente con nuestra oficina en Beloura Office Park, Sintra.",
    privacyTitle: "Privacidad y Aviso Legal",
    privacyIntro: "Tratamiento de datos, derechos RGPD e información obligatoria al consumidor en Portugal.",
  },
  footer: {
    ...en.footer,
    tagline: "Residencias prime y asesoría de inversión en Portugal.",
    privacy: "Privacidad y RGPD",
    rights: "Todos los derechos reservados.",
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = { en, pt, fr, es };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}
