// Quebec French (not France French). Register: "vous" throughout. The
// brand reads as warm but professional (a family auto shop building trust),
// not casual/youthful, so "vous" is the safer default per project guidance.
// "Courriel" not "email", "témoins" not "cookies", per CLAUDE.md's Quebec
// French note. "West Island" -> "l'Ouest-de-l'Île", the standard QC French
// name for the region (as used by West Island institutions themselves).
//
// NOT translated, on purpose: "Allancroft", the phone number, the civic
// address (149 Elm Avenue stays "Elm Avenue", not "avenue Elm"; Beaconsfield
// street names are not translated), "Google", and the JSON-LD day-of-week
// tokens (schema.org expects the English enum values regardless of page
// language). Real Google review quotes are also kept verbatim in English on
// this page; see the chat for why.

import type { Dictionary } from "./en";

export const fr = {
  nav: {
    services: "Services",
    reviews: "Avis",
    about: "À propos",
    faq: "FAQ",
    contact: "Contact",
  },

  header: {
    call: "Appeler",
    callNow: "Appeler maintenant",
    homeAriaLabel: "Accueil de {name}",
    langSwitchLabel: "EN",
    langSwitchAria: "Passer à l'anglais",
  },

  hero: {
    ratingSuffix: "étoiles, {count}+ avis sur Google",
    h1Line1: "Un service auto honnête,",
    h1Line2: "comme du monde, à Beaconsfield",
    subhead:
      "Que ce soit pour un changement d'huile, les freins, un diagnostic ou les pneus saisonniers, nous sommes le garage de quartier en qui Beaconsfield et l'Ouest-de-l'Île ont confiance. Estimations claires, travail de qualité.",
    openNow: "Ouvert maintenant",
    closedNow: "Fermé pour le moment",
    servingLine: "Au service de l'Ouest-de-l'Île de Montréal",
    scrollAria: "Aller aux services",
  },

  heroForm: {
    issueLabel: "Quel est le problème?",
    chooseIssue: "Choisissez un problème…",
    issueOptions: ["Changement d'huile", "Freins", "Pneus", "Moteur", "Bruit ou vibration", "Inspection", "Autre"],
    submit: "Demander un rappel",
    successBody: "Nous vous rappellerons dès que possible.",
  },

  services: {
    eyebrow: "Ce que nous faisons",
    title: "Tous les services pour votre véhicule, sous un même toit",
    subtitle:
      "Huit services essentiels pour garder les véhicules de Beaconsfield et de l'Ouest-de-l'Île sécuritaires et fiables, prêts à prendre la route toute l'année.",
    bookThisService: "Réserver ce service",
    list: [
      {
        slug: "oil-changes",
        icon: "oil",
        name: "Changements d'huile",
        blurb: "Un service d'huile et de filtre rapide et soigné pour garder votre moteur en bon état.",
      },
      {
        slug: "brake-repair",
        icon: "brake",
        name: "Réparation de freins",
        blurb: "Plaquettes, disques et inspections complètes des freins pour arrêter en toute confiance.",
      },
      {
        slug: "tire-service",
        icon: "tire",
        name: "Service de pneus",
        blurb: "Changements saisonniers, balancement, réparations et installation de pneus d'hiver.",
      },
      {
        slug: "engine-diagnostics",
        icon: "engine",
        name: "Diagnostic moteur",
        blurb: "Le voyant moteur est allumé? Nous trouvons la vraie cause, sans tâtonner.",
      },
      {
        slug: "battery-replacement",
        icon: "battery",
        name: "Remplacement de batterie",
        blurb: "Test et remplacement pour démarrer même les matins les plus froids.",
      },
      {
        slug: "suspension-steering",
        icon: "suspension",
        name: "Suspension et direction",
        blurb: "Amortisseurs, jambes de force et alignement pour une conduite douce et stable, en toute sécurité.",
      },
      {
        slug: "general-maintenance",
        icon: "wrench",
        name: "Entretien général",
        blurb: "Entretien planifié et mises au point pour éviter les surprises coûteuses.",
      },
      {
        slug: "seasonal-inspections",
        icon: "inspection",
        name: "Inspections saisonnières",
        blurb: "Vérifications avant l'hiver et l'été pour détecter les problèmes à temps.",
      },
    ],
  },

  reviews: {
    eyebrow: "Avis Google",
    title: "Ce que disent les conducteurs de l'Ouest-de-l'Île",
    subtitle: "De vrais avis de nos voisins de Beaconsfield et de conducteurs de tout l'Ouest-de-l'Île.",
    reviewsOnGoogle: "{count}+ avis sur Google",
    readAllButton: "Lire tous nos avis sur Google",
    googleReviewLabel: "Avis Google",
    starsAriaLabel: "{stars} étoiles sur 5",
    groupAriaLabel: "Avis de la clientèle",
  },

  why: {
    eyebrow: "À propos du garage",
    title: "Pourquoi les conducteurs de l'Ouest-de-l'Île nous font confiance",
    subtitle: "L'essentiel, fait honnêtement. C'est ce qui fait revenir Beaconsfield et l'Ouest-de-l'Île.",
    items: [
      {
        icon: "estimate",
        title: "Estimations gratuites",
        body: "Vous recevez une estimation claire avant qu'on touche à quoi que ce soit.",
      },
      {
        icon: "shield",
        title: "Nous travaillons uniquement avec votre accord",
        body: "Nous commençons une réparation seulement après votre autorisation. Votre véhicule, votre décision, à chaque fois.",
      },
      {
        icon: "home",
        title: "Vos voisins de l'Ouest-de-l'Île",
        body: "Un garage familial de Beaconsfield qui prend soin des conducteurs de l'Ouest-de-l'Île depuis {year}.",
      },
      {
        icon: "chat",
        title: "Des conseils honnêtes, en langage clair",
        body: "Nous expliquons ce qui est urgent, ce qui peut attendre, et pourquoi, pour que vous puissiez décider en toute confiance.",
      },
    ],
  },

  book: {
    eyebrow: "Réserver une visite",
    title: "Demandez votre rendez-vous",
    body: "Dites-nous ce dont votre véhicule a besoin et le moment qui vous convient. Nous vous contacterons pour confirmer votre rendez-vous.",
    preferToTalk: "Vous préférez nous parler? Appelez-nous directement au",
  },

  faq: {
    eyebrow: "Bon à savoir",
    title: "Questions fréquentes",
    items: [
      {
        q: "Comment puis-je être certain de ne payer que pour des réparations dont mon véhicule a vraiment besoin?",
        a: "Dans notre garage à Beaconsfield, nous vous remettons une estimation avant le début de tout travail.",
      },
      {
        q: "Est-ce que j'aurai un prix avant que les travaux commencent sur mon véhicule?",
        a: "Oui, toujours. Avant qu'on touche à votre véhicule, avant de commencer les travaux, vous recevez une estimation. Nous vous demandons toujours de nous communiquer les détails pertinents à l'avance, et si un imprévu survient en cours de réparation, nous faisons de notre mieux pour nous adapter.",
      },
      {
        q: "Y a-t-il des frais pour diagnostiquer le problème de mon véhicule?",
        a: "Un diagnostic informatisé du véhicule débute à 90 $. Une inspection mécanique générale débute à 60 $. Si vous procédez à la réparation, les frais d'inspection de 60 $ sont appliqués à votre facture finale.",
      },
      {
        q: "Offrez-vous des inspections avant achat pour les véhicules usagés dans l'Ouest-de-l'Île?",
        a: "Oui, sur rendez-vous ou en dépôt seulement. Prévoyez laisser votre véhicule pour au moins une demi-journée. Les frais sont de 60 $ pour une inspection mécanique générale à 40 points. Un essai routier est offert séparément moyennant un léger supplément si vous en voulez un, et le véhicule doit être immatriculé pour que nous puissions le prendre sur la route.",
      },
      {
        q: "Garantissez-vous vos réparations automobiles si quelque chose ne va pas plus tard?",
        a: "Les pièces sont garanties 1 an et/ou 20 000 km contre les défauts, sauf indication contraire. Si une réparation a été mal effectuée de notre part, nous assumons le travail et le corrigeons. Nous essayons toujours de signaler toute incertitude à l'avance, surtout pour les véhicules plus âgés dont l'historique d'entretien est incomplet.",
      },
      {
        q: "Et si je veux un deuxième avis ou si je décide d'attendre avant de faire la réparation?",
        a: "Vous pouvez repartir gratuitement tant que votre véhicule reste à l'extérieur de l'atelier. Une fois inspecté, les frais de vérification de 60 $ s'appliquent.",
      },
      {
        q: "Travaillez-vous sur ma marque et mon modèle?",
        a: "Nous prenons en charge les véhicules européens, asiatiques et américains pour l'entretien mécanique général à notre garage de Beaconsfield, jusqu'à la limite de poids de notre plus gros pont élévateur; les camions diesel surdimensionnés sont la seule exception.",
      },
      {
        q: "Ai-je besoin d'un rendez-vous, ou puis-je me présenter sans rendez-vous?",
        a: "Un rendez-vous est fortement recommandé. Les dépôts sont planifiés en plage horaire de matinée ou d'après-midi, alors prévoyez au moins une demi-journée, et parfois une journée complète. Les visites sans rendez-vous sont les bienvenues et nous faisons de notre mieux pour nous adapter.",
      },
      {
        q: "Puis-je être servi en français à Beaconsfield?",
        a: "Oui. Vous pouvez nous parler en français ou en anglais, en personne ou au téléphone.",
      },
    ],
  },

  contact: {
    eyebrow: "Nous trouver",
    title: "Contact et heures d'ouverture",
    subtitle: "En plein cœur de Beaconsfield, facilement accessible depuis tout l'Ouest-de-l'Île.",
    openNowPrefix: "Ouvert maintenant · ferme à",
    closed: "Fermé",
    hoursHeading: "Heures d'ouverture",
    getDirections: "Obtenir l'itinéraire",
    mapTitle: "Carte montrant {name}, {street}, {city}, {region}",
    readReviewsButton: "Lire nos {count}+ avis Google",
    openInMaps: "Ouvrir dans Google Maps",
  },

  ctaBand: {
    title: "Un bruit suspect? Un voyant allumé au tableau de bord? Voyons ça ensemble.",
    subtitle: "Appelez maintenant pour parler à une vraie personne, ou réservez en ligne en moins d'une minute.",
    bookOnline: "Réserver en ligne",
  },

  miniCta: {
    afterServices: { headline: "Besoin d'un de ces services?", secondaryText: "ou réservez en ligne" },
    afterReviews: { headline: "Les conducteurs de tout l'Ouest-de-l'Île nous font confiance." },
    afterFaq: { headline: "D'autres questions? Parlez à une vraie personne.", secondaryText: "ou envoyez-nous un message" },
  },

  footer: {
    explore: "Explorer",
    info: "Infos",
    privacy: "Politique de confidentialité",
    accessibility: "Accessibilité",
    reviewsOnGoogle: "Avis sur Google",
    seeUsOnGoogle: "Retrouvez-nous sur Google",
    rights: "Tous droits réservés",
    legalName: "Allancroft Station de Service Inc",
  },

  form: {
    name: "Nom",
    phone: "Téléphone",
    emailOptional: "Courriel (optionnel)",
    vehicle: "Véhicule (année / marque / modèle)",
    vehiclePlaceholder: "2018 Honda Civic",
    serviceNeeded: "Service requis",
    chooseService: "Choisissez un service…",
    otherNotSure: "Autre / pas certain",
    preferredDate: "Date préférée (optionnel)",
    preferredTime: "Heure préférée (optionnel)",
    selectTime: "Choisissez une heure…",
    morning: "Matin",
    afternoon: "Après-midi",
    anythingElse: "Autre chose à ajouter? (optionnel)",
    companyHoneypot: "Entreprise (laisser vide)",
    sending: "Envoi en cours…",
    submit: "Demander un rendez-vous",
    footnote: "Nous vous contacterons pour confirmer votre rendez-vous.",
    successTitle: "Demande reçue",
    successBody: "Merci, nous avons bien reçu votre demande. Nous vous contacterons pour confirmer votre rendez-vous.",
    errorBannerPrefix: "Une erreur est survenue lors de l'envoi de votre demande. Veuillez nous appeler au",
    errorBannerSuffix: "pour réserver autrement.",
    errNameRequired: "Veuillez entrer votre nom.",
    errPhoneRequired: "Nous avons besoin d'un numéro de téléphone pour vous joindre.",
    errDateInPast: "Veuillez choisir une date à partir d'aujourd'hui.",
    errEmailInvalid: "Veuillez entrer une adresse courriel valide (ex. : nom@gmail.com).",
  },

  hours: {
    days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    today: "Aujourd'hui",
    closed: "Fermé",
    weekdaysLabel: "Lun – Ven",
    saturdayLabel: "Samedi",
    sundayLabel: "Dimanche",
    tireSeasonPrefix: "Cet horaire change pendant la",
    tireSeasonWord: "saison des pneus",
    tireSeasonQuestion: "C'est quand, la saison des pneus?",
    tireSeasonAnswer:
      "Ça commence dès que le mercure passe le cap des 7 °C, habituellement de la fin octobre au début novembre pour les pneus d'hiver, et de la mi-avril à la fin avril pour les pneus d'été. Pendant ces périodes de pointe, on ouvre de 8 h 30 à 17 h 30 le samedi, au lieu de l'horaire habituel de 9 h à midi.",
  },

  mobileMenu: {
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    siteMenu: "Menu du site",
  },

  nap: {
    serving: "Dessert {areas}.",
  },

  meta: {
    homeTitle: "Garage auto Beaconsfield et Ouest-de-l'Île | Allancroft",
    homeDescription:
      "Garage familial de confiance à Beaconsfield. Freins, pneus et huile pour l'Ouest-de-l'Île. Appelez au {phone} ou réservez en ligne.",
    privacyTitle: "Politique de confidentialité | Allancroft",
    privacyDescription:
      "Comment Allancroft, garage de Beaconsfield, recueille, utilise et protège vos renseignements personnels selon la Loi 25 du Québec.",
    accessibilityTitle: "Accessibilité | Allancroft",
    accessibilityDescription:
      "L'engagement d'Allancroft envers un site web accessible conforme aux normes WCAG 2.2 AA, et comment signaler un problème d'accessibilité.",
    notFoundTitle: "Page introuvable | Allancroft",
    notFoundDescription: "Cette page n'a pas été trouvée. Retournez à la page d'accueil d'Allancroft ou appelez-nous à Beaconsfield.",
  },

  legalShared: {
    eyebrow: "Mentions légales",
    backToHome: "Retour à l'accueil",
  },

  privacyPage: {
    h1: "Politique de confidentialité",
    effectiveDatePrefix: "Date d'entrée en vigueur :",
    effectiveDatePlaceholder: "29 juin 2026",
    intro:
      "{name} (« nous ») respecte votre vie privée. Cette politique explique quels renseignements personnels nous recueillons lorsque vous utilisez ce site web, pourquoi nous les recueillons, comment nous les protégeons, et les choix qui s'offrent à vous. Elle est rédigée pour respecter nos obligations en vertu de la Loi sur la protection des renseignements personnels dans le secteur privé du Québec, telle que modifiée par la Loi 25.",
    collectHeading: "Renseignements que nous recueillons",
    collectIntro: "Nous ne recueillons que les renseignements que vous choisissez de nous fournir par l'entremise de notre formulaire de demande de rendez-vous. Cela peut inclure :",
    collectList: [
      "Votre nom",
      "Votre numéro de téléphone",
      "Votre adresse courriel (optionnelle)",
      "Les détails de votre véhicule (année, marque et modèle)",
      "Le service qui vous intéresse",
      "La date et l'heure que vous préférez (optionnel)",
      "Tout message ou toute note que vous ajoutez",
    ],
    collectNote: "Nous ne vous demandons pas de créer un compte, et nous ne recueillons aucun renseignement de paiement par l'entremise de ce site web.",
    whyHeading: "Pourquoi nous le recueillons",
    whyBody:
      "Nous utilisons ces renseignements pour une seule raison : répondre à votre demande, communiquer avec vous et planifier votre rendez-vous. Nous ne vendons pas vos renseignements personnels et ne les utilisons pas à des fins publicitaires.",
    storageHeading: "Comment vos renseignements sont conservés et partagés",
    storageBody:
      "Lorsque vous soumettez le formulaire, vos renseignements sont transmis à notre fournisseur de services de formulaires et envoyés par courriel au garage afin que nous puissions vous recontacter. L'accès est limité aux personnes responsables des réservations. Nous ne partageons pas vos renseignements avec des tiers, sauf si cela est nécessaire pour répondre à votre demande ou si la loi l'exige. Certains fournisseurs de services peuvent conserver des données à l'extérieur du Québec; nous prenons des mesures raisonnables pour les protéger pendant leur transmission et leur conservation.",
    retentionHeading: "Combien de temps nous les conservons",
    retentionBody:
      "Nous conservons les demandes de rendez-vous seulement le temps nécessaire pour vous servir et tenir nos registres commerciaux habituels, après quoi elles sont supprimées ou anonymisées.",
    cookiesHeading: "Témoins et analyses",
    cookiesBody:
      "Ce site web n'utilise pas de témoins publicitaires ou de témoins de suivi tiers. Si nous ajoutons des outils d'analyse au site dans le futur, nous mettrons d'abord cette politique à jour.",
    rightsHeading: "Vos droits",
    rightsBody:
      "En vertu de la Loi 25, vous avez le droit d'accéder aux renseignements personnels que nous détenons à votre sujet, de nous demander de les corriger et de nous demander de les supprimer. Pour faire une demande, communiquez avec notre personne responsable de la protection des renseignements personnels aux coordonnées ci-dessous. Nous répondrons dans les délais prévus par la loi.",
    officerHeading: "Responsable de la protection des renseignements personnels",
    officerIntro: "Notre personne désignée responsable de la protection des renseignements personnels est :",
    officerName: "Nom :",
    officerNamePlaceholder: "[NOM DE LA PERSONNE RESPONSABLE]",
    officerEmail: "Courriel :",
    officerEmailPlaceholder: "allancroftstationservice@gmail.com",
    officerPhone: "Téléphone :",
    officerAddress: "Adresse :",
    changesHeading: "Modifications de cette politique",
    changesBody: "Nous pouvons mettre à jour cette politique de temps à autre. La date d'entrée en vigueur indiquée en haut montre la date de la dernière révision.",
  },

  accessibilityPage: {
    h1: "Accessibilité",
    intro:
      "{name} veut que tout le monde puisse nous trouver, en apprendre davantage sur nos services et réserver une visite, peu importe ses capacités ou l'appareil utilisé. Nous visons à respecter les règles d'accessibilité des contenus Web (WCAG) 2.2, niveau AA.",
    whatWeDoHeading: "Ce que nous faisons",
    whatWeDoList: [
      "Un contraste de texte clair et des tailles de police lisibles",
      "Un focus clavier visible et une navigation complète au clavier",
      "Des étiquettes appropriées sur chaque champ de formulaire",
      "Des descriptions textuelles pour les images et les icônes",
      "Une prise en charge des mouvements réduits pour les visiteurs qui préfèrent moins d'animation",
    ],
    ongoingHeading: "Un effort continu",
    ongoingBody:
      "L'accessibilité est un processus continu. Nous testons notre site et corrigeons les problèmes à mesure que nous les découvrons. Si quelque chose est difficile à utiliser ou à lire, nous voulons le savoir afin de le corriger.",
    reportHeading: "Signaler un problème",
    reportBody: "Si vous rencontrez un obstacle à l'accessibilité sur ce site web, dites-le-nous et nous ferons notre possible pour vous aider et corriger le problème.",
    reportEmail: "Courriel :",
    reportEmailPlaceholder: "allancroftstationservice@gmail.com",
    reportPhone: "Téléphone :",
  },

  notFoundPage: {
    heading: "Cette page a pris un mauvais virage",
    body: "Nous n'avons pas trouvé la page que vous cherchiez. Remettons-vous sur la route.",
    backHome: "Retour à l'accueil",
  },
} satisfies Dictionary;
