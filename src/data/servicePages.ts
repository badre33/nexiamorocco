export type ServicePage = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  serviceValue: string;
  clientProfile?: string;
  situations: string[];
  services: string[];
  deliverables: string[];
  process: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "expertise-comptable-audit-casablanca",
    eyebrow: "Expertise comptable & audit",
    title: "Expertise comptable et audit à Casablanca",
    intro: "Sécurisez vos comptes, vos obligations et vos décisions avec une équipe locale capable de coordonner comptabilité, audit, fiscalité et reporting.",
    serviceValue: "expertise-comptable",
    situations: ["Clôture annuelle ou remise à niveau comptable", "Croissance, réorganisation ou besoin de reporting fiable", "Préparation d'un audit légal, contractuel ou d'une levée de fonds"],
    services: ["Tenue, révision et supervision comptable", "Établissement des comptes annuels et reporting", "Audit légal et contractuel", "Assistance fiscale et sociale", "Mise en place de procédures et contrôle interne"],
    deliverables: ["Comptes et états de synthèse", "Dossier de révision documenté", "Rapport d'audit ou de recommandations", "Tableaux de bord adaptés à la direction"],
    process: [{ title: "Cadrage", text: "Nous identifions vos obligations, vos échéances et les zones de risque." }, { title: "Diagnostic", text: "Nous analysons les données, procédures et points de contrôle existants." }, { title: "Exécution", text: "Une équipe dédiée réalise la mission et partage les points d'avancement." }, { title: "Restitution", text: "Vous recevez des livrables clairs et un plan d'actions priorisé." }],
    faq: [{ question: "Pouvez-vous reprendre une comptabilité en cours d'année ?", answer: "Oui. La reprise commence par un diagnostic des données disponibles, des déclarations et des rapprochements afin de définir le périmètre de régularisation." }, { question: "Intervenez-vous auprès de filiales de groupes étrangers ?", answer: "Oui. L'accompagnement peut intégrer les obligations marocaines et les exigences de reporting du groupe." }, { question: "Comment obtenir une proposition ?", answer: "Un premier échange permet de qualifier le volume, les délais et les livrables attendus avant l'envoi d'une proposition adaptée." }],
    related: ["commissaire-aux-comptes-maroc", "conseil-fiscal-maroc", "externalisation-comptable-maroc"]
  },
  {
    slug: "commissaire-aux-comptes-maroc",
    eyebrow: "Audit & assurance",
    title: "Commissaire aux comptes au Maroc",
    intro: "Faites certifier vos comptes et sécurisez l'information financière avec une démarche d'audit indépendante, structurée et adaptée à votre activité.",
    serviceValue: "commissariat-aux-comptes",
    situations: ["Nomination obligatoire ou volontaire d'un commissaire aux comptes", "Renouvellement de mandat ou changement d'auditeur", "Besoin de fiabiliser les comptes avant une opération stratégique"],
    services: ["Commissariat aux comptes", "Audit contractuel et procédures convenues", "Revue du contrôle interne", "Audit d'acquisition", "Reporting à destination des actionnaires ou du groupe"],
    deliverables: ["Plan de mission et calendrier", "Synthèse des risques et points d'audit", "Rapports prévus par la mission", "Recommandations de contrôle interne"],
    process: [{ title: "Acceptation", text: "Vérification de l'indépendance, compréhension du besoin et cadrage du mandat." }, { title: "Planification", text: "Analyse des risques et définition des travaux à mener." }, { title: "Travaux", text: "Tests, échanges avec les équipes et revue des éléments probants." }, { title: "Conclusion", text: "Restitution des constats et émission des rapports applicables." }],
    faq: [{ question: "Quand faut-il nommer un commissaire aux comptes ?", answer: "L'obligation dépend notamment de la forme juridique et de la situation de l'entité. Nous vérifions avec vous les critères applicables au moment du cadrage." }, { question: "Quelle est la durée d'une mission ?", answer: "Le calendrier dépend de la taille, de la qualité des données et des échéances de gouvernance. Il est défini dès la planification." }, { question: "Pouvez-vous auditer une filiale marocaine pour son groupe ?", answer: "Oui, avec coordination possible des instructions et formats de reporting transmis par l'auditeur du groupe." }],
    related: ["expertise-comptable-audit-casablanca", "due-diligence-maroc", "ifrs-consolidation-maroc"]
  },
  {
    slug: "conseil-fiscal-maroc",
    eyebrow: "Fiscalité",
    title: "Conseil fiscal pour entreprises au Maroc",
    intro: "Anticipez vos risques fiscaux, sécurisez vos opérations et prenez vos décisions sur la base d'une lecture claire de leurs conséquences au Maroc.",
    serviceValue: "conseil-fiscal",
    situations: ["Opération exceptionnelle, investissement ou restructuration", "Contrôle fiscal ou revue de conformité", "Flux internationaux et transactions intragroupe"],
    services: ["Conseil fiscal courant", "Revue fiscale et diagnostic de risques", "Assistance lors des contrôles", "Fiscalité internationale", "Structuration d'opérations et prix de transfert"],
    deliverables: ["Note d'analyse et recommandations", "Cartographie des risques fiscaux", "Dossier documentaire", "Plan de mise en conformité"],
    process: [{ title: "Question", text: "Nous précisons l'opération, les faits et la décision à sécuriser." }, { title: "Analyse", text: "Nous examinons les textes, pièces et positions applicables." }, { title: "Options", text: "Nous présentons les scénarios, impacts et risques associés." }, { title: "Mise en œuvre", text: "Nous accompagnons la documentation et les démarches retenues." }],
    faq: [{ question: "Réalisez-vous des revues fiscales avant acquisition ?", answer: "Oui. Une revue ciblée permet d'identifier les principaux risques fiscaux et leurs impacts potentiels." }, { question: "Intervenez-vous en cas de contrôle fiscal ?", answer: "Oui, depuis la préparation des pièces et réponses jusqu'aux échanges liés à la procédure." }, { question: "Pouvez-vous traiter les flux avec une société étrangère ?", answer: "Oui. La mission peut couvrir les conventions, retenues, prix de transfert et obligations documentaires pertinentes." }],
    related: ["creer-societe-maroc", "due-diligence-maroc", "implantation-filiale-maroc"]
  },
  {
    slug: "externalisation-paie-casablanca",
    eyebrow: "Social & paie",
    title: "Externalisation de la paie à Casablanca",
    intro: "Fiabilisez la paie, les déclarations sociales et le suivi administratif avec un processus documenté et un interlocuteur dédié.",
    serviceValue: "social-paie",
    situations: ["Équipe RH contrainte ou croissance des effectifs", "Besoin de confidentialité et de continuité", "Filiale étrangère souhaitant déléguer la paie locale"],
    services: ["Production et contrôle des bulletins", "Déclarations sociales", "Gestion des entrées et sorties", "Suivi des variables et absences", "Reporting de paie"],
    deliverables: ["Bulletins et états de paie", "Fichiers de paiement et écritures comptables", "Déclarations et bordereaux", "Tableau de contrôle mensuel"],
    process: [{ title: "Reprise", text: "Collecte des dossiers, paramétrage et contrôle des cumuls." }, { title: "Variables", text: "Transmission sécurisée selon un calendrier partagé." }, { title: "Contrôle", text: "Production, revue des écarts et validation avant édition." }, { title: "Clôture", text: "Livraison des documents, déclarations et reporting." }],
    faq: [{ question: "Pouvez-vous reprendre la paie en cours d'année ?", answer: "Oui, après contrôle des cumuls, paramètres, dossiers salariés et déclarations déjà produites." }, { question: "Comment sont échangées les variables ?", answer: "Le circuit et les responsabilités sont définis au démarrage afin de sécuriser les données et les délais." }, { question: "Accompagnez-vous les filiales étrangères ?", answer: "Oui, avec un reporting pouvant être adapté aux attentes du siège." }],
    related: ["externalisation-comptable-maroc", "implantation-filiale-maroc", "expertise-comptable-audit-casablanca"]
  },
  {
    slug: "creer-societe-maroc",
    eyebrow: "Création & implantation",
    title: "Créer une société au Maroc",
    intro: "Structurez votre projet d'implantation avec un accompagnement coordonné, du choix de la forme juridique jusqu'aux premières obligations comptables, fiscales et sociales.",
    serviceValue: "creation-societe",
    situations: ["Création d'une entreprise marocaine", "Ouverture d'une filiale ou succursale", "Projet porté par des associés ou investisseurs étrangers"],
    services: ["Cadrage de la structure", "Coordination des formalités de constitution", "Immatriculations et obligations initiales", "Mise en place comptable et fiscale", "Organisation de la paie et du reporting"],
    deliverables: ["Feuille de route de création", "Liste des pièces et calendrier", "Dossier de constitution coordonné", "Plan des obligations post-création"],
    process: [{ title: "Projet", text: "Nous clarifions l'activité, l'actionnariat et les objectifs d'implantation." }, { title: "Structure", text: "Les options sont comparées au regard des besoins opérationnels et fiscaux." }, { title: "Formalités", text: "Nous coordonnons le dossier et son avancement avec les intervenants concernés." }, { title: "Démarrage", text: "Nous mettons en place les fonctions comptables, fiscales, sociales et de reporting." }],
    faq: [{ question: "Quelle forme juridique choisir ?", answer: "Le choix dépend de l'actionnariat, de la gouvernance, du financement et du projet. Il doit être validé après analyse de votre situation." }, { question: "Combien de temps faut-il prévoir ?", answer: "Le délai varie selon la structure, la disponibilité des pièces et les formalités nécessaires. Un calendrier réaliste est fourni après cadrage." }, { question: "Pouvez-vous accompagner un investisseur étranger ?", answer: "Oui, en coordonnant l'implantation locale et les besoins de reporting international." }],
    related: ["implantation-filiale-maroc", "conseil-fiscal-maroc", "externalisation-comptable-maroc"]
  },
  {
    slug: "due-diligence-maroc",
    eyebrow: "Transaction services",
    title: "Due diligence financière et fiscale au Maroc",
    intro: "Identifiez les risques, les ajustements et les points de négociation avant une acquisition, une prise de participation ou une cession.",
    serviceValue: "due-diligence",
    situations: ["Acquisition ou prise de participation", "Cession et préparation d'une data room", "Partenariat, levée de fonds ou réorganisation"],
    services: ["Due diligence financière", "Due diligence fiscale et sociale", "Analyse de la qualité des résultats", "Revue du besoin en fonds de roulement", "Assistance à la préparation vendeur"],
    deliverables: ["Rapport exécutif orienté décision", "Analyse des risques et ajustements", "Questions complémentaires et points de négociation", "Synthèse des actions post-opération"],
    process: [{ title: "Périmètre", text: "Définition des enjeux, seuils et informations prioritaires." }, { title: "Data room", text: "Analyse structurée des données et échanges avec le management." }, { title: "Constats", text: "Qualification des risques, ajustements et sujets à approfondir." }, { title: "Décision", text: "Restitution concise et appui aux discussions de transaction." }],
    faq: [{ question: "Travaillez-vous côté acquéreur et côté vendeur ?", answer: "Oui. Le périmètre et les livrables sont adaptés à la position et aux objectifs du client." }, { question: "La mission couvre-t-elle la fiscalité ?", answer: "Elle peut intégrer un volet fiscal et social, défini lors du cadrage." }, { question: "Pouvez-vous intervenir dans un calendrier court ?", answer: "Oui lorsque les informations et interlocuteurs sont disponibles. Les priorités et limites sont alors définies explicitement." }],
    related: ["corporate-finance-maroc", "conseil-fiscal-maroc", "commissaire-aux-comptes-maroc"]
  },
  {
    slug: "corporate-finance-maroc",
    eyebrow: "Corporate finance",
    title: "Corporate finance et M&A au Maroc",
    intro: "Préparez et pilotez vos opérations de financement, de cession ou d'acquisition avec des analyses financières orientées décision.",
    serviceValue: "corporate-finance",
    situations: ["Cession, acquisition ou rapprochement", "Levée de fonds ou recherche de financement", "Valorisation d'entreprise ou réorganisation capitalistique"],
    services: ["Évaluation d'entreprise", "Modélisation financière", "Préparation de business plan", "Assistance M&A", "Analyse de scénarios de financement"],
    deliverables: ["Modèle financier documenté", "Rapport de valorisation", "Mémorandum ou support investisseur", "Analyse des scénarios et sensibilités"],
    process: [{ title: "Objectif", text: "Clarification de la décision, des parties prenantes et du calendrier." }, { title: "Données", text: "Normalisation des historiques et construction des hypothèses." }, { title: "Analyse", text: "Modélisation, valorisation et comparaison des scénarios." }, { title: "Opération", text: "Préparation des supports et accompagnement des échanges." }],
    faq: [{ question: "Réalisez-vous des valorisations indépendantes ?", answer: "Oui, selon un périmètre, des hypothèses et des méthodes explicités dans le rapport." }, { question: "Pouvez-vous préparer un business plan bancaire ?", answer: "Oui. Le modèle est structuré autour des hypothèses opérationnelles, du financement et des indicateurs de remboursement." }, { question: "Accompagnez-vous les négociations ?", answer: "L'intervention peut inclure une assistance financière aux différentes étapes de l'opération." }],
    related: ["due-diligence-maroc", "ifrs-consolidation-maroc", "conseil-fiscal-maroc"]
  },
  {
    slug: "externalisation-comptable-maroc",
    eyebrow: "Outsourcing",
    title: "Externalisation comptable au Maroc",
    intro: "Déléguez tout ou partie de votre fonction comptable à une équipe locale, avec des responsabilités claires, un calendrier maîtrisé et un reporting exploitable.",
    serviceValue: "externalisation-comptable",
    situations: ["Filiale sans équipe finance locale", "Croissance nécessitant un renfort fiable", "Besoin d'harmoniser clôture et reporting groupe"],
    services: ["Tenue et supervision comptable", "Clôtures périodiques", "Déclarations fiscales courantes", "Reporting groupe", "Assistance au contrôle interne"],
    deliverables: ["Balance et grand livre contrôlés", "États de synthèse et reporting", "Calendrier des obligations", "Tableau de suivi des points ouverts"],
    process: [{ title: "Transition", text: "Cartographie des flux, accès, responsabilités et données à reprendre." }, { title: "Organisation", text: "Mise en place du calendrier et des contrôles attendus." }, { title: "Production", text: "Traitement périodique et échanges avec vos équipes." }, { title: "Pilotage", text: "Restitution des chiffres, anomalies et actions à mener." }],
    faq: [{ question: "Peut-on externaliser seulement une partie de la comptabilité ?", answer: "Oui. Le périmètre peut être limité à certains cycles, clôtures, déclarations ou travaux de supervision." }, { question: "Le reporting peut-il suivre le format du groupe ?", answer: "Oui, sous réserve de cadrer les référentiels, délais et contrôles attendus." }, { question: "Comment organisez-vous la transition ?", answer: "Un plan de reprise détaille les données, interlocuteurs, contrôles et jalons avant le passage en production." }],
    related: ["expertise-comptable-audit-casablanca", "externalisation-paie-casablanca", "implantation-filiale-maroc"]
  },
  {
    slug: "implantation-filiale-maroc",
    eyebrow: "International business",
    title: "Implantation et gestion de filiale au Maroc",
    intro: "Disposez d'un point de coordination local pour créer, structurer et administrer votre filiale marocaine tout en répondant aux attentes du siège.",
    serviceValue: "implantation-maroc",
    clientProfile: "entreprise-marocaine",
    situations: ["Groupe étranger entrant sur le marché marocain", "Filiale locale sans direction financière complète", "Besoin d'un reporting fiable entre le Maroc et le siège"],
    services: ["Cadrage de l'implantation", "Coordination juridique, fiscale et sociale", "Comptabilité et reporting groupe", "Paie et administration locale", "Appui aux fonctions finance"],
    deliverables: ["Feuille de route d'implantation", "Calendrier de conformité", "Reporting périodique", "Tableau des risques et décisions"],
    process: [{ title: "Entrée", text: "Analyse du modèle opérationnel et des contraintes du groupe." }, { title: "Installation", text: "Coordination de la structure et des obligations de démarrage." }, { title: "Exploitation", text: "Mise en place des processus comptables, fiscaux et sociaux." }, { title: "Coordination", text: "Reporting et échanges réguliers avec les responsables locaux et le siège." }],
    faq: [{ question: "Travaillez-vous en anglais avec les sièges étrangers ?", answer: "Oui. Les échanges et livrables peuvent être adaptés aux équipes internationales." }, { question: "Pouvez-vous centraliser plusieurs fonctions support ?", answer: "Oui, selon le périmètre retenu : comptabilité, fiscalité, paie, reporting et coordination locale." }, { question: "Accompagnez-vous aussi une filiale déjà créée ?", answer: "Oui. Un diagnostic initial permet de reprendre ou d'améliorer les processus existants." }],
    related: ["creer-societe-maroc", "externalisation-comptable-maroc", "ifrs-consolidation-maroc"]
  },
  {
    slug: "ifrs-consolidation-maroc",
    eyebrow: "Reporting & normes",
    title: "IFRS et consolidation au Maroc",
    intro: "Fiabilisez vos comptes consolidés, vos liasses de reporting et vos retraitements IFRS avec une méthode traçable et adaptée au calendrier du groupe.",
    serviceValue: "ifrs",
    situations: ["Première consolidation ou changement de périmètre", "Conversion vers les normes IFRS", "Accélération et sécurisation des clôtures groupe"],
    services: ["Assistance à la consolidation", "Conversion et retraitements IFRS", "Préparation des liasses", "Documentation des positions comptables", "Amélioration du processus de clôture"],
    deliverables: ["Liasses et tableaux de consolidation", "Écritures de retraitement documentées", "Notes de position comptable", "Manuel et calendrier de clôture"],
    process: [{ title: "Référentiel", text: "Identification des écarts, périmètres et exigences de reporting." }, { title: "Données", text: "Collecte, contrôle et rapprochement des informations sources." }, { title: "Retraitements", text: "Calcul, documentation et validation des ajustements." }, { title: "Clôture", text: "Production des livrables et suivi des points d'amélioration." }],
    faq: [{ question: "Pouvez-vous accompagner une première adoption IFRS ?", answer: "Oui, depuis le diagnostic des écarts jusqu'à la documentation et aux données comparatives nécessaires." }, { question: "Intervenez-vous sur une liasse groupe existante ?", answer: "Oui. Nous pouvons assister la filiale dans la production, le contrôle et la justification de sa liasse." }, { question: "Pouvez-vous former les équipes ?", answer: "La mission peut inclure des ateliers ciblés sur les normes et traitements pertinents pour l'entreprise." }],
    related: ["commissaire-aux-comptes-maroc", "externalisation-comptable-maroc", "corporate-finance-maroc"]
  },
  {
    slug: "accompagnement-entreprises-maroc",
    eyebrow: "Entreprises au Maroc",
    title: "Accompagnement des entreprises au Maroc",
    intro: "Un interlocuteur pluridisciplinaire pour sécuriser vos obligations, structurer votre fonction finance et accompagner chaque étape de votre croissance au Maroc.",
    serviceValue: "conseil-gestion",
    situations: ["Entreprise marocaine en croissance ou en transformation", "Direction financière souhaitant fiabiliser ses clôtures et son pilotage", "Besoin de coordonner audit, fiscalité, comptabilité, paie et conseil"],
    services: ["Diagnostic comptable, fiscal et organisationnel", "Audit légal et contractuel", "Externalisation comptable et paie", "Reporting, consolidation et IFRS", "Conseil fiscal, financier et contrôle interne"],
    deliverables: ["Feuille de route priorisée", "Calendrier de conformité", "Reporting de direction", "Recommandations et responsabilités formalisées"],
    process: [{ title: "Enjeux", text: "Nous identifions vos priorités, obligations et échéances de décision." }, { title: "Diagnostic", text: "Nous évaluons les processus, données et risques qui conditionnent la mission." }, { title: "Plan d’action", text: "Nous définissons les expertises, livrables et responsables nécessaires." }, { title: "Pilotage", text: "Un interlocuteur coordonne les travaux et les restitutions avec votre direction." }],
    faq: [{ question: "Pouvez-vous regrouper plusieurs expertises dans une même mission ?", answer: "Oui. Le périmètre peut coordonner comptabilité, fiscalité, paie, audit et conseil autour d'un calendrier commun." }, { question: "Intervenez-vous auprès de PME et de groupes ?", answer: "Oui. L'équipe et les livrables sont dimensionnés selon la taille, l'organisation et les enjeux de l'entreprise." }, { question: "Comment démarre l'accompagnement ?", answer: "Un échange de qualification permet d'identifier les urgences, les interlocuteurs et les informations nécessaires au diagnostic." }],
    related: ["expertise-comptable-audit-casablanca", "conseil-fiscal-maroc", "externalisation-comptable-maroc"]
  },
  {
    slug: "s-implanter-au-maroc",
    eyebrow: "Implantation internationale",
    title: "S’implanter et développer une activité au Maroc",
    intro: "Nexia Morocco accompagne les groupes, entrepreneurs et investisseurs étrangers depuis le choix de la structure jusqu'au fonctionnement quotidien de leur activité marocaine.",
    serviceValue: "implantation-maroc",
    clientProfile: "groupe-etranger",
    situations: ["Création d'une filiale ou d'une succursale au Maroc", "Reprise d'une structure existante ou démarrage d'une activité locale", "Besoin d'un relais entre les équipes marocaines et le siège étranger"],
    services: ["Choix et mise en place de la structure", "Coordination juridique, fiscale et sociale", "Comptabilité, paie et obligations locales", "Reporting groupe et assistance IFRS", "Appui aux dirigeants et fonctions support"],
    deliverables: ["Feuille de route d'implantation", "Comparatif des options de structure", "Calendrier des formalités et obligations", "Organisation du reporting vers le siège"],
    process: [{ title: "Business model", text: "Nous clarifions l'activité, les flux, l'actionnariat et les objectifs au Maroc." }, { title: "Structure", text: "Nous cadrons les options juridiques, fiscales, sociales et opérationnelles." }, { title: "Installation", text: "Nous coordonnons les formalités et la mise en place des fonctions locales." }, { title: "Exploitation", text: "Nous assurons ou supervisons comptabilité, fiscalité, paie et reporting." }],
    faq: [{ question: "Can you work with an overseas head office in English?", answer: "Yes. Meetings, project coordination and recurring reporting can be delivered in English for international management teams." }, { question: "Faut-il créer une filiale ou une succursale ?", answer: "La réponse dépend du modèle opérationnel, de la gouvernance, des flux et de la fiscalité. Les options doivent être comparées avant les formalités." }, { question: "Pouvez-vous gérer la comptabilité et la paie après la création ?", answer: "Oui. L'accompagnement peut se poursuivre avec une fonction support locale externalisée et un reporting adapté au siège." }],
    related: ["creer-societe-maroc", "implantation-filiale-maroc", "externalisation-comptable-maroc"]
  },
  {
    slug: "investir-acquerir-entreprise-maroc",
    eyebrow: "Investissement & transactions",
    title: "Investir ou acquérir une entreprise au Maroc",
    intro: "Évaluez les risques, la performance et les implications fiscales d'une opération au Maroc avec des analyses conçues pour éclairer la décision et la négociation.",
    serviceValue: "due-diligence",
    clientProfile: "investisseur",
    situations: ["Acquisition ou prise de participation dans une société marocaine", "Joint-venture, financement ou partenariat stratégique", "Cession d'une entreprise et préparation de la documentation vendeur"],
    services: ["Due diligence financière, fiscale et sociale", "Analyse de la qualité des résultats et de la dette", "Valorisation et modélisation financière", "Fiscalité de la transaction", "Assistance à la négociation et au plan post-acquisition"],
    deliverables: ["Rapport exécutif orienté décision", "Cartographie des risques", "Ajustements de valeur et points de négociation", "Plan d'actions post-transaction"],
    process: [{ title: "Thèse", text: "Nous identifions les objectifs de l'opération et les risques déterminants." }, { title: "Périmètre", text: "Nous définissons les travaux, seuils, données et délais de la revue." }, { title: "Analyse", text: "Nos équipes examinent la performance, les risques et les hypothèses de valeur." }, { title: "Décision", text: "Nous restituons les constats et accompagnons les arbitrages de la transaction." }],
    faq: [{ question: "Intervenez-vous pour des investisseurs étrangers ?", answer: "Oui. Les travaux peuvent être menés en coordination avec le siège, les conseils internationaux et les autres intervenants de la transaction." }, { question: "La due diligence couvre-t-elle la fiscalité marocaine ?", answer: "Oui, si elle est incluse dans le périmètre. Les risques fiscaux et sociaux sont alors analysés avec leurs impacts potentiels." }, { question: "Pouvez-vous intervenir côté vendeur ?", answer: "Oui. Nous pouvons préparer la data room, analyser les points sensibles et produire une vendor assistance adaptée au calendrier de cession." }],
    related: ["due-diligence-maroc", "corporate-finance-maroc", "conseil-fiscal-maroc"]
  }
];

// ─── English landing pages ───────────────────────────────────────────────────
export const enServicePages: ServicePage[] = [
  {
    slug: "audit-services-morocco",
    eyebrow: "Audit & Assurance",
    title: "Audit Services in Morocco",
    intro: "Independent, structured audit services for companies operating in Morocco — statutory audit, internal control review, and acquisition audit coordinated with your group.",
    serviceValue: "audit",
    situations: [
      "Statutory audit obligation or voluntary appointment",
      "Mandate renewal or change of auditor",
      "Pre-transaction financial reliability review",
      "Foreign subsidiary audit with group reporting requirements"
    ],
    services: [
      "Statutory audit (commissariat aux comptes)",
      "Contractual audit & agreed-upon procedures",
      "Internal control review",
      "Acquisition audit",
      "Group reporting and consolidation support"
    ],
    deliverables: [
      "Engagement letter and audit plan",
      "Risk summary and audit findings",
      "Statutory or contractual audit reports",
      "Internal control recommendations"
    ],
    process: [
      { title: "Scoping", text: "We assess independence, understand your context, and define the engagement." },
      { title: "Planning", text: "We perform a risk analysis and design the audit programme." },
      { title: "Fieldwork", text: "Our team runs tests, liaises with management, and gathers audit evidence." },
      { title: "Reporting", text: "We deliver clear findings and applicable reports." }
    ],
    faq: [
      { question: "Is statutory audit mandatory in Morocco?", answer: "Yes, for certain legal forms and thresholds. We verify the applicable criteria at the scoping stage and advise on the appointment process." },
      { question: "Can you audit a Moroccan subsidiary for a foreign group?", answer: "Yes. We can coordinate with the group auditor and deliver findings in the format required by headquarters." },
      { question: "How long does an audit engagement take?", answer: "The timeline depends on company size, data quality, and governance deadlines. It is agreed upfront during planning." }
    ],
    related: ["expertise-comptable-audit-casablanca", "due-diligence-maroc", "ifrs-consolidation-maroc"]
  },
  {
    slug: "tax-advisory-morocco",
    eyebrow: "Tax Advisory",
    title: "Tax Advisory Services in Morocco",
    intro: "Anticipate tax risk, secure your transactions, and make informed decisions with a clear picture of their fiscal consequences in Morocco.",
    serviceValue: "conseil-fiscal",
    situations: [
      "Investment, restructuring, or exceptional transaction",
      "Tax audit or compliance review",
      "Cross-border flows and intragroup transactions",
      "Transfer pricing documentation obligations"
    ],
    services: [
      "Ongoing tax advisory",
      "Tax health check and risk diagnosis",
      "Tax audit assistance",
      "International tax and cross-border structuring",
      "Transfer pricing — documentation and policy"
    ],
    deliverables: [
      "Tax opinion or structuring memo",
      "Risk mapping and remediation plan",
      "Transfer pricing documentation (master file / local file)",
      "Tax compliance calendar"
    ],
    process: [
      { title: "Briefing", text: "We define the scope, the entity's profile, and the transactions at stake." },
      { title: "Analysis", text: "We identify applicable rules, risks, and structuring options." },
      { title: "Recommendations", text: "We deliver a documented opinion with practical action points." },
      { title: "Follow-up", text: "We support implementation and monitor ongoing compliance." }
    ],
    faq: [
      { question: "Is transfer pricing documentation mandatory in Morocco?", answer: "Yes, for companies with annual revenue or balance sheet above MAD 50 million that have related-party transactions. Documentation must be produced within 30 days of a tax authority request." },
      { question: "Can you assist during a tax audit?", answer: "Yes. We handle correspondence with the tax authority, analyse the administration's position, and advise on the appropriate response strategy." },
      { question: "Do you work with foreign-headed groups?", answer: "Yes. We handle the Moroccan leg and can coordinate with your group's tax team or external advisors." }
    ],
    related: ["conseil-fiscal-maroc", "prix-de-transfert-maroc", "due-diligence-maroc"]
  },
  {
    slug: "set-up-company-morocco",
    eyebrow: "Company Formation",
    title: "Set Up a Company in Morocco",
    intro: "Structure, incorporate, and operate your Moroccan entity from day one — legal form selection, registration, accounting, payroll, and regulatory compliance handled end to end.",
    serviceValue: "creation-societe",
    situations: [
      "Incorporating a subsidiary, branch, or representative office",
      "Entering the Moroccan market as a foreign investor",
      "Restructuring an existing entity",
      "Post-incorporation compliance setup"
    ],
    services: [
      "Legal structure selection (SARL, SA, branch, rep office)",
      "Incorporation and registration with the Commercial Register",
      "Capital account opening (compte CED for foreign investors)",
      "Accounting and payroll setup",
      "Tax registration and ongoing compliance"
    ],
    deliverables: [
      "Incorporation documents (articles of association, meeting minutes and Commercial Register records)",
      "Tax and social registration certificates",
      "Chart of accounts and accounting setup",
      "Payroll processing framework"
    ],
    process: [
      { title: "Structuring", text: "We advise on the optimal legal form based on your activity, ownership, and tax profile." },
      { title: "Incorporation", text: "We coordinate all filings with the Commercial Register, tax authority, and other relevant agencies." },
      { title: "Operational setup", text: "Accounting, payroll, and reporting frameworks are put in place before operations start." },
      { title: "Ongoing support", text: "Monthly or quarterly compliance handled by a dedicated team." }
    ],
    faq: [
      { question: "What is the minimum share capital for a SARL in Morocco?", answer: "Since 2015, the minimum capital for a SARL is MAD 1. For an SA the minimum is MAD 300,000. Capital requirements vary by regulated sector." },
      { question: "Can a foreign national be a manager of a Moroccan company?", answer: "Yes. A foreign national may serve as gérant of a SARL or president of an SA, subject to their residence and work-permit situation." },
      { question: "How long does incorporation take?", answer: "Typically 2 to 4 weeks once all documents are in order. We coordinate the full process and advise on any sector-specific authorisations required." }
    ],
    related: ["creer-societe-maroc", "implanter-filiale-maroc", "conseil-fiscal-maroc"]
  },
  {
    slug: "transfer-pricing-morocco",
    eyebrow: "Transfer Pricing",
    title: "Transfer Pricing in Morocco",
    intro: "Meet Moroccan transfer pricing documentation requirements, manage audit risk, and align your intercompany policy with OECD standards and local regulations.",
    serviceValue: "prix-transfert",
    situations: [
      "Annual revenue or balance sheet above MAD 50 million",
      "Significant intercompany transactions (goods, services, IP, financing)",
      "A tax audit focused on transfer pricing",
      "New intercompany transactions that need to be covered by a transfer pricing policy"
    ],
    services: [
      "Transfer pricing documentation (master file & local file)",
      "Intercompany policy design",
      "Benchmarking and comparability analysis",
      "Audit defence and tax authority correspondence",
      "Advance pricing arrangement (APA) support"
    ],
    deliverables: [
      "Master file (group-level documentation)",
      "Local file (documentation for the Moroccan entity)",
      "Benchmarking study",
      "Intercompany agreement templates",
      "Risk assessment memo"
    ],
    process: [
      { title: "Scoping", text: "We map related-party transactions, identify documentation obligations, and assess audit exposure." },
      { title: "Economic analysis", text: "We select the appropriate OECD method and perform the benchmarking study." },
      { title: "Documentation", text: "We draft the master file and local file in the format required by Moroccan regulations." },
      { title: "Review & update", text: "Annual update of the documentation to reflect changes in the group and market conditions." }
    ],
    faq: [
      { question: "What is the documentation threshold in Morocco?", answer: "Companies with annual revenue or balance sheet exceeding MAD 50 million and related-party transactions must maintain transfer pricing documentation. It must be produced within 30 days of a tax authority request." },
      { question: "What penalty applies for missing documentation?", answer: "A penalty of 0.5% of undocumented transaction value applies, with a minimum of MAD 200,000 and a maximum of MAD 2,000,000 per fiscal year." },
      { question: "Which transfer pricing methods are accepted in Morocco?", answer: "Morocco follows OECD guidelines. The comparable uncontrolled price (CUP), cost plus, resale price, transactional net margin (TNMM), and transactional profit split methods are all applicable." }
    ],
    related: ["conseil-fiscal-maroc", "prix-de-transfert-maroc", "due-diligence-maroc"]
  }
];

export const servicePageBySlug = Object.fromEntries([
  ...servicePages.map((page) => [page.slug, page]),
  ...enServicePages.map((page) => [page.slug, page])
]);
