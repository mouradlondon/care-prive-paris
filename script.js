
let smoothScroll = null;

const copy = {
  fr: {
    languageLabel: "Choisir une langue",
    contact: "Nous contacter",
    emergency: "Care Privé Paris ne se substitue pas aux services d’urgence. En cas d’urgence médicale, contactez immédiatement le 15 ou le 112.",
    allPages: "Toutes les pages",
    navConcierge: "Notre conciergerie",
    navIndividuals: "Particuliers",
    navProfessionals: "Professionnels",
    navSpecialties: "Nos spécialités",
    navNetwork: "Notre réseau médical",
    navAbout: "À propos",
    navPartners: "Nos partenaires",
    partnersTitleLead: "Nos",
    partnersTitleAccent: "partenaires",
    partnerPlaceholder: "Partenaire",
    navApp: "Application mobile",
    navFaq: "Questions fréquentes",
    heroEyebrow: "Conciergerie médicale privée à Paris",
    headlineA: "L’excellence médicale,",
    headlineB: "en toute intimité.",
    heroIntro: "Care Privé Paris vous accompagne dans la coordination de votre parcours de santé, grâce à un réseau de professionnels sélectionnés et à une attention personnalisée.",
    heroIntroLine1: "Care Privé Paris vous accompagne dans la coordination de votre parcours de santé,",
    heroIntroLine2: "grâce à un réseau de professionnels sélectionnés et à une attention personnalisée.",
    primaryCta: "Découvrir notre accompagnement",
    tagLabel: "Un accompagnement sur mesure",
    tagCoordination: "Coordination médicale",
    tagNetwork: "Réseau sélectionné",
    tagFamilies: "Familles internationales",
    tagProfessionals: "Professionnels & organisations",
    aboutEyebrow: "À propos de nous",
    aboutTitleA: "Votre interlocuteur privilégié ",
    aboutTitleB: "coordonne chaque étape ",
    aboutTitleC: "de votre parcours de",
    aboutTitleD: "santé.",
    featureAppointmentA: "Rendez-vous médicaux",
    featureAppointmentB: "sous 72 heures",
    featureWhatsappA: "Réponse WhatsApp",
    featureWhatsappB: "sous une heure",
    featureBilingual: "Professionnels de santé au minimum bilingues français-anglais",
    featurePrivacy: "Confidentialité et accompagnement personnalisé",
    portraitAlt: "Une femme souriante utilise une tablette avec un stylet.",
    pathwaysEyebrow: "Choix du parcours",
    pathwaysTitleLead: "Un accompagnement pensé pour chaque",
    pathwaysTitleAccent: "parcours.",
    pathwaysLead: "Particulier ou professionnel, découvrez une réponse adaptée à votre situation.",
    individualTitle: "Vous êtes un particulier",
    individualDescription: "Accompagnement des familles, expatriés et particuliers souhaitant déléguer la coordination de leur parcours de santé.",
    individualPointA: "Familles expatriées et clientèle internationale",
    individualPointB: "Dirigeants, entrepreneurs et personnalités publiques",
    individualPointC: "Familles de sportifs et résidents français",
    individualCta: "Découvrir l'accompagnement privé",
    individualAlt: "Une famille réunie dans un moment de tendresse.",
    professionalTitle: "Vous êtes un professionnel",
    professionalDescription: "Solutions personnalisées pour les entreprises, clubs sportifs, établissements hôteliers et organisations souhaitant accompagner leurs collaborateurs ou leurs clients.",
    professionalPointA: "Clubs sportifs et staffs médicaux",
    professionalPointB: "Entreprises et groupes internationaux",
    professionalPointC: "Palaces, hôtels et conciergeries privées",
    professionalCta: "Découvrir nos solutions professionnelles",
    professionalAlt: "Portrait d’un homme souriant portant des lunettes, en pleine conversation.",
    servicesEyebrow: "Notre accompagnement",
    servicesTitleLead: "Un interlocuteur",
    servicesTitleLastLine: "pour chaque",
    servicesTitleAccent: "étape",
    servicesIntro: "Care Privé Paris vous aide à organiser vos démarches de santé, du premier rendez-vous au suivi dans la durée.",
    servicesCta: "Choisir mon parcours",
    serviceTitle1: "Coordination des rendez-vous médicaux",
    serviceDescription1: "Nous vous aidons à trouver des créneaux et à organiser vos consultations et examens en fonction de vos besoins.",
    serviceTitle2: "Orientation vers des médecins et spécialistes",
    serviceDescription2: "Votre interlocuteur vous oriente vers des professionnels de santé en tenant compte de votre situation et de vos besoins.",
    serviceTitle3: "Bilan de santé initial",
    serviceDescription3: "Nous coordonnons l’organisation de votre bilan avec les professionnels concernés pour faire le point au début de votre accompagnement.",
    serviceTitle4: "Organisation du parcours de soins",
    serviceDescription4: "Nous vous aidons à planifier les consultations, examens et rendez-vous de suivi au fil de votre parcours.",
    serviceTitle5: "Suivi personnalisé dans la durée",
    serviceDescription5: "Vous gardez un interlocuteur dédié pour vos prochaines démarches et pour ajuster l’accompagnement si vos besoins évoluent.",
    serviceTitle6: "Accompagnement des familles internationales",
    serviceDescription6: "Nous aidons les familles à s’orienter dans le système de santé français et à organiser leurs démarches à Paris.",
    serviceTitle7: "Facilitation des échanges avec les professionnels de santé",
    serviceDescription7: "Nous facilitons la prise de contact et les échanges pratiques avec les professionnels qui vous accompagnent.",
    processLabel: "Le fonctionnement",
    processTitleLead: "Comment fonctionne",
    processTitleLastLine: "Care",
    processTitleAccent: "Privé ?",
    processPhotoAlt: "Portrait d’une personne souriante, les yeux fermés au soleil.",
    processStep1: "Premier échange",
    processText1: "Nous échangeons avec vous pour comprendre votre situation et vos attentes.",
    processStep2: "Intégration personnalisée",
    processText2: "Nous organisons votre bilan initial et la préparation de votre dossier médical.",
    processStep3: "Coordination médicale",
    processText3: "Nous identifions les professionnels adaptés à vos besoins et organisons vos rendez-vous.",
    processStep4: "Suivi dans la durée",
    processText4: "Nous assurons un suivi personnalisé et coordonnons les prochaines étapes.",
    networkLabel: "Notre réseau médical",
    networkTitle: "La confiance commence",
    networkTitleEmLead: "par la",
    networkTitleEm: "rencontre.",
    networkIntro: "À Paris, Care Privé rencontre les professionnels de son réseau et porte une attention particulière à leurs qualifications, à la qualité de l’accueil et à la communication avec les patients.",
    networkCta: "Découvrir notre réseau médical",
    networkCriterion1: "Qualifications",
    networkDetail1: "Nous examinons le parcours et les qualifications de chaque professionnel.",
    networkCriterion2: "Rencontres individuelles",
    networkDetail2: "Nous rencontrons chaque professionnel avant son intégration au réseau.",
    networkCriterion3: "Français et anglais",
    networkDetail3: "La maîtrise des deux langues facilite les échanges avec les patients et les familles internationales.",
    networkCriterion4: "Cadre de consultation",
    networkDetail4: "Nous prêtons attention aux conditions d’accueil, à la confidentialité et au confort des patients.",
    specialtiesLabel: "Nos spécialités",
    specialtiesTitle: "Des spécialités",
    specialtiesTitleEmLead: "pour chaque",
    specialtiesTitleEm: "besoin",
    specialtiesIntro: "De la médecine générale aux consultations spécialisées, Care Privé Paris vous aide à trouver le professionnel adapté à votre situation.",
    specialtiesCta: "Découvrir toutes nos spécialités",
    specialtyName1: "Médecine générale",
    specialtyText1: "Consultations courantes et suivi de santé.",
    specialtyName2: "Pédiatrie",
    specialtyText2: "Soins et suivi de l’enfant et de l’adolescent.",
    specialtyName3: "Cardiologie",
    specialtyText3: "Consultations pour la santé cardiovasculaire.",
    specialtyName4: "Dermatologie",
    specialtyText4: "Consultations pour la peau, les cheveux et les ongles.",
    specialtyName5: "Gynécologie",
    specialtyText5: "Consultations et suivi gynécologique.",
    specialtyName6: "Médecine du sport",
    specialtyText6: "Suivi de la santé liée à la pratique sportive.",
    specialtyName7: "Kinésithérapie",
    specialtyText7: "Rééducation et accompagnement de la mobilité.",
    specialtyName8: "Ostéopathie",
    specialtyText8: "Consultations axées sur la mobilité et le confort.",
    foundersLabel: "Les fondatrices",
    foundersTitle: "Deux regards,",
    foundersTitleEmLead: "une vision",
    foundersTitleEm: "commune.",
    foundersIntro: "Mathilde et Lydie ont créé Care Privé Paris pour simplifier les démarches de santé des familles et des professionnels internationaux. Leur projet réunit une connaissance du parcours de soins et une expérience vécue de la mobilité à l’étranger.",
    mathildeRole: "L’expérience du soin",
    mathildeBio: "Son parcours dans le domaine infirmier lui a donné une connaissance concrète des besoins des patients et de la coordination des soins.",
    lydieRole: "L’expérience internationale",
    lydieBio: "Ayant vécu dans plusieurs pays, elle connaît les difficultés de s’orienter dans un système de santé à l’étranger. Elle apporte ce regard à l’accompagnement des familles internationales.",
    foundersCta: "Découvrir notre histoire",
    foundersPortraitAlt: "Mathilde et Lydie, les fondatrices de Care Privé Paris, devant le logo de la maison.",
    foundersSessionAlt: "Les deux fondatrices de Care Privé Paris travaillent ensemble à une table.",
    appHeading: "La coordination,",
    appHeadingEmLead: "à portée de",
    appHeadingEm: "main",
    appIntro: "Care Privé développe une application réservée aux professionnels de santé habilités de son réseau. Elle est conçue pour faciliter la gestion des disponibilités et la coordination avec l’équipe Care Privé.",
    appSoon: "Bientôt disponible sur l’App Store et Google Play.",
    appCta: "Découvrir l’application",
    faqHeading: "Vos questions,",
    faqHeadingEmLead: "nos",
    faqHeadingEm: "réponses.",
    faqIntro: "Les informations utiles pour comprendre notre accompagnement et savoir à qui vous adresser.",
    faqMore: "Une autre question ?",
    finalCta: "Échanger avec notre équipe",
    finalHeading: "Parlons de santé",
    finalHeadingLead: "et de vos",
    finalHeadingAccent: "besoins.",
    finalIntro: "Notre équipe est à votre disposition pour échanger sur vos besoins et vous présenter un accompagnement adapté.",
    finalWhatsapp: "Nous contacter sur WhatsApp",
    footerContact: "Contact et réseaux",
    primaryNavigation: "Navigation principale",
    footerCare: "Accompagnement",
    footerDiscover: "La maison",
    footerPhoneLabel: "Téléphone",
    footerEmailLabel: "E-mail",
    footerSocialLabel: "Réseaux sociaux",
    footerBrandLine: "Conciergerie médicale privée",
    footerBrandLocation: "à Paris",
    footerLegal: "Mentions légales",
    footerPrivacy: "Politique de confidentialité",
    footerCookies: "Gestion des cookies",
    faqQuestion1: "Qu’est-ce qu’une conciergerie médicale privée ?",
    faqAnswer1: "Care Privé vous aide à organiser vos rendez-vous, à trouver les professionnels adaptés et à coordonner votre parcours de soins. Les professionnels de santé restent responsables des décisions médicales.",
    faqQuestion2: "À qui s’adresse Care Privé Paris ?",
    faqAnswer2: "Nous accompagnons les particuliers et les familles, qu’ils soient expatriés ou non. Nous proposons aussi des solutions aux entreprises et aux organisations.",
    faqQuestion3: "Comment fonctionne l’adhésion ?",
    faqAnswer3: "Un premier échange permet de comprendre vos besoins et de vous présenter les modalités de l’accompagnement annuel.",
    faqQuestion4: "Dans quelles zones intervenez-vous ?",
    faqAnswer4: "Care Privé intervient principalement à Paris, notamment dans les 7e, 8e, 16e et 17e arrondissements. Le réseau peut s’étendre à Neuilly-sur-Seine selon les professionnels disponibles.",
    faqQuestion5: "Les médecins parlent-ils anglais ?",
    faqAnswer5: "La maîtrise du français et de l’anglais est un critère de sélection des professionnels de santé du réseau.",
    faqQuestion6: "Care Privé intervient-elle en cas d’urgence médicale ?",
    faqAnswer6: "Care Privé ne se substitue pas aux services d’urgence. En cas d’urgence médicale en France, appelez le 15 ou le 112.",
    pageTitle: "Care Privé Paris - L’excellence médicale, en toute intimité",
    pageDescription: "Care Privé Paris vous accompagne dans la coordination de votre parcours de santé, avec attention et confidentialité."
  },
  en: {
    languageLabel: "Choose a language",
    contact: "Get in touch",
    emergency: "Care Privé Paris does not replace emergency services. In a medical emergency, call 15 or 112 immediately.",
    allPages: "All pages",
    navConcierge: "Our concierge service",
    navIndividuals: "Individuals",
    navProfessionals: "Professionals",
    navSpecialties: "Specialties",
    navNetwork: "Our medical network",
    navAbout: "About us",
    navPartners: "Our partners",
    partnersTitleLead: "Our",
    partnersTitleAccent: "partners",
    partnerPlaceholder: "Partner",
    navApp: "Mobile app",
    navFaq: "Frequently asked questions",
    heroEyebrow: "Private medical concierge in Paris",
    headlineA: "Medical excellence,",
    headlineB: "with quiet discretion.",
    heroIntro: "Care Privé Paris coordinates your healthcare journey through a carefully selected network of professionals and personal, attentive support.",
    heroIntroLine1: "Care Privé Paris coordinates your healthcare journey",
    heroIntroLine2: "through a carefully selected network of professionals and personal, attentive support.",
    primaryCta: "Discover our approach",
    tagLabel: "Personalised support",
    tagCoordination: "Medical coordination",
    tagNetwork: "Carefully selected network",
    tagFamilies: "International families",
    tagProfessionals: "Professionals & organisations",
    aboutEyebrow: "About us",
    aboutTitleA: "A dedicated point of contact ",
    aboutTitleB: "coordinates every step ",
    aboutTitleC: "of your healthcare",
    aboutTitleD: "journey.",
    featureAppointmentA: "Medical appointments",
    featureAppointmentB: "within 72 hours",
    featureWhatsappA: "WhatsApp replies",
    featureWhatsappB: "within one hour",
    featureBilingual: "Healthcare professionals at least bilingual in French and English",
    featurePrivacy: "Confidentiality and personalised support",
    portraitAlt: "A smiling woman uses a tablet with a stylus.",
    pathwaysEyebrow: "Choose your pathway",
    pathwaysTitleLead: "Thoughtful support for every",
    pathwaysTitleAccent: "journey.",
    pathwaysLead: "Whether you are an individual or an organisation, discover support tailored to your needs.",
    individualTitle: "For individuals",
    individualDescription: "Support for families, expatriates and individuals who wish to delegate the coordination of their healthcare journey.",
    individualPointA: "Expatriate families and international clients",
    individualPointB: "Executives, entrepreneurs and public figures",
    individualPointC: "Sports families and French residents",
    individualCta: "Discover private support",
    individualAlt: "A family sharing a tender moment.",
    professionalTitle: "For professionals",
    professionalDescription: "Tailored solutions for companies, sports clubs, hotels and organisations seeking to support their employees or clients.",
    professionalPointA: "Professional sports clubs and medical teams",
    professionalPointB: "International companies and groups",
    professionalPointC: "Luxury hotels and private concierge services",
    professionalCta: "Discover our professional solutions",
    professionalAlt: "Portrait of a smiling man wearing glasses in conversation.",
    servicesEyebrow: "How we help",
    servicesTitleLead: "One point of contact",
    servicesTitleLastLine: "at every",
    servicesTitleAccent: "step",
    servicesIntro: "Care Privé Paris helps you organise your healthcare, from your first appointment to ongoing follow-up.",
    servicesCta: "Find your pathway",
    serviceTitle1: "Medical appointment coordination",
    serviceDescription1: "We help you find suitable times and organise consultations and tests around your needs.",
    serviceTitle2: "Guidance in finding doctors and specialists",
    serviceDescription2: "Your dedicated contact helps you find healthcare professionals suited to your circumstances and needs.",
    serviceTitle3: "Initial health assessment",
    serviceDescription3: "We coordinate your initial assessment with the relevant healthcare professionals so you can take stock as your support begins.",
    serviceTitle4: "Organising your care pathway",
    serviceDescription4: "We help you plan consultations, tests and follow-up appointments as your care progresses.",
    serviceTitle5: "Ongoing personalised support",
    serviceDescription5: "You keep a dedicated point of contact for the next steps and can adjust the support as your needs change.",
    serviceTitle6: "Support for international families",
    serviceDescription6: "We help families navigate the French healthcare system and organise their care in Paris.",
    serviceTitle7: "Simplifying communication with healthcare professionals",
    serviceDescription7: "We help you get in touch and coordinate practical arrangements with the professionals involved in your care.",
    processLabel: "The process",
    processTitleLead: "How does",
    processTitleLastLine: "Care Privé",
    processTitleAccent: "work?",
    processPhotoAlt: "Portrait of a smiling person with eyes closed in the sunlight.",
    processStep1: "First conversation",
    processText1: "We talk with you to understand your circumstances and expectations.",
    processStep2: "Personalised onboarding",
    processText2: "We arrange your initial assessment and help set up your medical record.",
    processStep3: "Medical coordination",
    processText3: "We find healthcare professionals suited to your needs and arrange your appointments.",
    processStep4: "Ongoing support",
    processText4: "We provide personalised follow-up and coordinate the next steps.",
    networkLabel: "Our medical network",
    networkTitle: "Trust begins",
    networkTitleEmLead: "with a",
    networkTitleEm: "conversation.",
    networkIntro: "In Paris, Care Privé meets the professionals in its network and pays close attention to their qualifications, the care setting and how they communicate with patients.",
    networkCta: "Discover our medical network",
    networkCriterion1: "Qualifications",
    networkDetail1: "We review each professional’s training and qualifications.",
    networkCriterion2: "Individual meetings",
    networkDetail2: "We meet each professional before they join the network.",
    networkCriterion3: "French and English",
    networkDetail3: "Fluency in both languages makes it easier to communicate with patients and international families.",
    networkCriterion4: "Consultation setting",
    networkDetail4: "We consider how patients are welcomed and how the setting supports privacy and comfort.",
    specialtiesLabel: "Our specialties",
    specialtiesTitle: "A specialty",
    specialtiesTitleEmLead: "for every",
    specialtiesTitleEm: "need",
    specialtiesIntro: "From general practice to specialist consultations, Care Privé Paris helps you find the right professional for your needs.",
    specialtiesCta: "Explore all our specialties",
    specialtyName1: "General practice",
    specialtyText1: "Routine consultations and ongoing care.",
    specialtyName2: "Paediatrics",
    specialtyText2: "Care for children and adolescents.",
    specialtyName3: "Cardiology",
    specialtyText3: "Consultations for cardiovascular health.",
    specialtyName4: "Dermatology",
    specialtyText4: "Consultations for skin, hair and nails.",
    specialtyName5: "Gynaecology",
    specialtyText5: "Gynaecological consultations and follow-up.",
    specialtyName6: "Sports medicine",
    specialtyText6: "Healthcare for people who play sports.",
    specialtyName7: "Physiotherapy",
    specialtyText7: "Rehabilitation and mobility support.",
    specialtyName8: "Osteopathy",
    specialtyText8: "Consultations focused on mobility and comfort.",
    foundersLabel: "The founders",
    foundersTitle: "Two perspectives,",
    foundersTitleEmLead: "one shared",
    foundersTitleEm: "vision.",
    foundersIntro: "Mathilde and Lydie founded Care Privé Paris to make healthcare easier to navigate for international families and professionals. They bring together first-hand knowledge of care pathways and the experience of living abroad.",
    mathildeRole: "A background in nursing",
    mathildeBio: "Her nursing background gave her practical insight into patients’ needs and how their care is coordinated.",
    lydieRole: "International experience",
    lydieBio: "Having lived in several countries, she understands how difficult it can be to navigate healthcare abroad. That perspective informs the support she offers international families.",
    foundersCta: "Discover our story",
    foundersPortraitAlt: "Mathilde and Lydie, the founders of Care Privé Paris, in front of the brand logo.",
    foundersSessionAlt: "The two founders of Care Privé Paris work together at a table.",
    appHeading: "Coordination",
    appHeadingEmLead: "at your",
    appHeadingEm: "fingertips",
    appIntro: "Care Privé is developing an app for authorised healthcare professionals in its network. It is designed to help them manage availability and coordinate with the Care Privé team.",
    appSoon: "Coming soon to the App Store and Google Play.",
    appCta: "Explore the app",
    faqHeading: "Your questions,",
    faqHeadingEmLead: "",
    faqHeadingEm: "answered.",
    faqIntro: "What to know about our support and who to contact.",
    faqMore: "Still have a question?",
    finalCta: "Speak with our team",
    finalHeading: "Let’s talk about",
    finalHeadingLead: "your health",
    finalHeadingAccent: "needs.",
    finalIntro: "Our team is here to discuss your needs and explain what support would suit you.",
    finalWhatsapp: "Contact us on WhatsApp",
    footerContact: "Contact and social media",
    primaryNavigation: "Main navigation",
    footerCare: "Care and support",
    footerDiscover: "About Care Privé",
    footerPhoneLabel: "Phone",
    footerEmailLabel: "Email",
    footerSocialLabel: "Social media",
    footerBrandLine: "Private medical concierge",
    footerBrandLocation: "in Paris",
    footerLegal: "Legal notice",
    footerPrivacy: "Privacy policy",
    footerCookies: "Cookie settings",
    faqQuestion1: "What is a private medical concierge?",
    faqAnswer1: "Care Privé helps you arrange appointments, find suitable healthcare professionals and coordinate your care. Healthcare professionals remain responsible for medical decisions.",
    faqQuestion2: "Who is Care Privé Paris for?",
    faqAnswer2: "We support individuals and families, including expatriates and local residents. We also offer solutions for businesses and organisations.",
    faqQuestion3: "How does membership work?",
    faqAnswer3: "An initial conversation helps us understand your needs and explain how annual support works.",
    faqQuestion4: "Which areas do you cover?",
    faqAnswer4: "Care Privé mainly operates in Paris, particularly in the 7th, 8th, 16th and 17th arrondissements. The network may extend to Neuilly-sur-Seine depending on professional availability.",
    faqQuestion5: "Do the doctors speak English?",
    faqAnswer5: "Fluency in French and English is a selection criterion for healthcare professionals in the network.",
    faqQuestion6: "Does Care Privé handle medical emergencies?",
    faqAnswer6: "Care Privé does not replace emergency services. In a medical emergency in France, call 15 or 112.",
    pageTitle: "Care Privé Paris - Medical excellence, with quiet discretion",
    pageDescription: "Care Privé Paris coordinates your healthcare journey in Paris with attentive, discreet support and a carefully selected medical network."
  },
  es: {
    languageLabel: "Elegir idioma",
    contact: "Contacto",
    emergency: "Care Privé Paris no sustituye a los servicios de emergencia. En caso de urgencia médica, llame inmediatamente al 15 o al 112.",
    allPages: "Todas las páginas",
    navConcierge: "Nuestro servicio de concierge",
    navIndividuals: "Particulares",
    navProfessionals: "Profesionales",
    navSpecialties: "Especialidades",
    navNetwork: "Nuestra red médica",
    navAbout: "Quiénes somos",
    navPartners: "Nuestros socios",
    partnersTitleLead: "Nuestros",
    partnersTitleAccent: "socios",
    partnerPlaceholder: "Socio",
    navApp: "Aplicación móvil",
    navFaq: "Preguntas frecuentes",
    heroEyebrow: "Concierge médica privada en París",
    headlineA: "Excelencia médica,",
    headlineB: "con total discreción.",
    heroIntro: "Care Privé Paris coordina su recorrido de salud y le facilita el acceso a una red seleccionada de profesionales, con una atención personalizada.",
    heroIntroLine1: "Care Privé Paris coordina su recorrido de salud y le facilita el acceso",
    heroIntroLine2: "a una red seleccionada de profesionales, con una atención personalizada.",
    primaryCta: "Descubra nuestro acompañamiento",
    tagLabel: "Atención a su medida",
    tagCoordination: "Coordinación médica",
    tagNetwork: "Red médica seleccionada",
    tagFamilies: "Familias internacionales",
    tagProfessionals: "Profesionales y organizaciones",
    aboutEyebrow: "Sobre nosotros",
    aboutTitleA: "Su interlocutor de confianza ",
    aboutTitleB: "coordina cada etapa ",
    aboutTitleC: "de su recorrido",
    aboutTitleD: "salud.",
    featureAppointmentA: "Citas médicas",
    featureAppointmentB: "en un plazo de 72 horas",
    featureWhatsappA: "Respuesta por WhatsApp",
    featureWhatsappB: "en menos de una hora",
    featureBilingual: "Profesionales sanitarios bilingües en francés e inglés como mínimo",
    featurePrivacy: "Confidencialidad y atención personalizada",
    portraitAlt: "Una mujer sonriente utiliza una tableta con un lápiz digital.",
    pathwaysEyebrow: "Elija su recorrido",
    pathwaysTitleLead: "Una atención pensada para cada",
    pathwaysTitleAccent: "recorrido.",
    pathwaysLead: "Si es particular o profesional, descubra una solución adaptada a su situación.",
    individualTitle: "Si es un particular",
    individualDescription: "Atención para familias, expatriados y particulares que desean delegar la coordinación de su recorrido de salud.",
    individualPointA: "Familias expatriadas y clientela internacional",
    individualPointB: "Directivos, emprendedores y figuras públicas",
    individualPointC: "Familias de deportistas y residentes franceses",
    individualCta: "Descubra la atención privada",
    individualAlt: "Una familia compartiendo un momento de ternura.",
    professionalTitle: "Si es un profesional",
    professionalDescription: "Soluciones personalizadas para empresas, clubes deportivos, establecimientos hoteleros y organizaciones que desean acompañar a sus colaboradores o clientes.",
    professionalPointA: "Clubes deportivos profesionales y equipos médicos",
    professionalPointB: "Empresas y grupos internacionales",
    professionalPointC: "Hoteles de lujo y servicios de concierge privada",
    professionalCta: "Descubra nuestras soluciones profesionales",
    professionalAlt: "Retrato de un hombre sonriente con gafas durante una conversación.",
    servicesEyebrow: "Nuestro acompañamiento",
    servicesTitleLead: "Un interlocutor",
    servicesTitleLastLine: "en cada",
    servicesTitleAccent: "etapa",
    servicesIntro: "Care Privé Paris le ayuda a organizar sus gestiones de salud, desde la primera cita hasta el seguimiento a largo plazo.",
    servicesCta: "Elija su recorrido",
    serviceTitle1: "Coordinación de citas médicas",
    serviceDescription1: "Le ayudamos a encontrar horarios y a organizar consultas y pruebas según sus necesidades.",
    serviceTitle2: "Orientación hacia médicos y especialistas",
    serviceDescription2: "Su interlocutor le orienta hacia profesionales sanitarios teniendo en cuenta su situación y sus necesidades.",
    serviceTitle3: "Evaluación inicial de salud",
    serviceDescription3: "Coordinamos su evaluación inicial con los profesionales sanitarios correspondientes para valorar su situación al comenzar el acompañamiento.",
    serviceTitle4: "Organización del recorrido asistencial",
    serviceDescription4: "Le ayudamos a planificar las consultas, las pruebas y las citas de seguimiento a lo largo de su recorrido.",
    serviceTitle5: "Seguimiento personalizado a largo plazo",
    serviceDescription5: "Cuenta con un interlocutor de referencia para sus próximas gestiones y para adaptar el acompañamiento si cambian sus necesidades.",
    serviceTitle6: "Acompañamiento a familias internacionales",
    serviceDescription6: "Ayudamos a las familias a orientarse en el sistema sanitario francés y a organizar sus gestiones en París.",
    serviceTitle7: "Comunicación con los profesionales sanitarios",
    serviceDescription7: "Facilitamos el contacto y las gestiones prácticas con los profesionales que le acompañan.",
    processLabel: "Cómo trabajamos",
    processTitleLead: "¿Cómo funciona",
    processTitleLastLine: "Care",
    processTitleAccent: "Privé?",
    processPhotoAlt: "Retrato de una persona sonriente con los ojos cerrados al sol.",
    processStep1: "Primera conversación",
    processText1: "Hablamos con usted para conocer su situación y sus expectativas.",
    processStep2: "Incorporación personalizada",
    processText2: "Organizamos su evaluación inicial y la preparación de su expediente médico.",
    processStep3: "Coordinación médica",
    processText3: "Buscamos profesionales adecuados para sus necesidades y organizamos sus citas.",
    processStep4: "Seguimiento a largo plazo",
    processText4: "Le ofrecemos un seguimiento personalizado y coordinamos los próximos pasos.",
    networkLabel: "Nuestra red médica",
    networkTitle: "La confianza empieza",
    networkTitleEmLead: "con un",
    networkTitleEm: "encuentro.",
    networkIntro: "En París, Care Privé se reúne con los profesionales de su red y presta especial atención a su formación, a la calidad de la acogida y a la comunicación con los pacientes.",
    networkCta: "Descubra nuestra red médica",
    networkCriterion1: "Cualificaciones",
    networkDetail1: "Revisamos la trayectoria y las cualificaciones de cada profesional.",
    networkCriterion2: "Encuentros individuales",
    networkDetail2: "Nos reunimos con cada profesional antes de que se incorpore a la red.",
    networkCriterion3: "Francés e inglés",
    networkDetail3: "El dominio de ambos idiomas facilita la comunicación con los pacientes y las familias internacionales.",
    networkCriterion4: "Entorno de consulta",
    networkDetail4: "Prestamos atención a la acogida, la privacidad y la comodidad de los pacientes.",
    specialtiesLabel: "Nuestras especialidades",
    specialtiesTitle: "Una especialidad",
    specialtiesTitleEmLead: "para cada",
    specialtiesTitleEm: "necesidad",
    specialtiesIntro: "Desde la medicina general hasta las consultas especializadas, Care Privé Paris le ayuda a encontrar al profesional adecuado.",
    specialtiesCta: "Descubra todas nuestras especialidades",
    specialtyName1: "Medicina general",
    specialtyText1: "Consultas habituales y seguimiento de salud.",
    specialtyName2: "Pediatría",
    specialtyText2: "Atención a niños y adolescentes.",
    specialtyName3: "Cardiología",
    specialtyText3: "Consultas de salud cardiovascular.",
    specialtyName4: "Dermatología",
    specialtyText4: "Consultas para la piel, el cabello y las uñas.",
    specialtyName5: "Ginecología",
    specialtyText5: "Consultas y seguimiento ginecológico.",
    specialtyName6: "Medicina deportiva",
    specialtyText6: "Atención relacionada con la práctica deportiva.",
    specialtyName7: "Fisioterapia",
    specialtyText7: "Rehabilitación y apoyo a la movilidad.",
    specialtyName8: "Osteopatía",
    specialtyText8: "Consultas centradas en la movilidad y el bienestar.",
    foundersLabel: "Las fundadoras",
    foundersTitle: "Dos perspectivas,",
    foundersTitleEmLead: "una visión",
    foundersTitleEm: "compartida.",
    foundersIntro: "Mathilde y Lydie fundaron Care Privé Paris para facilitar las gestiones de salud a familias y profesionales internacionales. Su proyecto une el conocimiento de los recorridos asistenciales y la experiencia de haber vivido en el extranjero.",
    mathildeRole: "La experiencia asistencial",
    mathildeBio: "Su trayectoria en enfermería le ha dado un conocimiento práctico de las necesidades de los pacientes y de la coordinación de la atención.",
    lydieRole: "La experiencia internacional",
    lydieBio: "Tras vivir en varios países, conoce las dificultades de orientarse en un sistema sanitario extranjero. Esa perspectiva guía su acompañamiento a las familias internacionales.",
    foundersCta: "Descubra nuestra historia",
    foundersPortraitAlt: "Mathilde y Lydie, fundadoras de Care Privé Paris, ante el logotipo de la marca.",
    foundersSessionAlt: "Las dos fundadoras de Care Privé Paris trabajan juntas en una mesa.",
    appHeading: "La coordinación,",
    appHeadingEmLead: "al alcance de la",
    appHeadingEm: "mano",
    appIntro: "Care Privé está desarrollando una aplicación reservada a los profesionales sanitarios autorizados de su red. Está pensada para facilitar la gestión de la disponibilidad y la coordinación con el equipo de Care Privé.",
    appSoon: "Próximamente en App Store y Google Play.",
    appCta: "Descubra la aplicación",
    faqHeading: "Sus preguntas,",
    faqHeadingEmLead: "",
    faqHeadingEm: "respondidas.",
    faqIntro: "Información útil para conocer nuestro acompañamiento y saber a quién acudir.",
    faqMore: "¿Tiene otra pregunta?",
    finalCta: "Hable con nuestro equipo",
    finalHeading: "Hablemos de salud",
    finalHeadingLead: "y de sus",
    finalHeadingAccent: "necesidades.",
    finalIntro: "Nuestro equipo está a su disposición para conocer sus necesidades y presentarle un acompañamiento adecuado.",
    finalWhatsapp: "Contáctenos por WhatsApp",
    footerContact: "Contacto y redes sociales",
    primaryNavigation: "Navegación principal",
    footerCare: "Acompañamiento",
    footerDiscover: "Sobre Care Privé",
    footerPhoneLabel: "Teléfono",
    footerEmailLabel: "Correo electrónico",
    footerSocialLabel: "Redes sociales",
    footerBrandLine: "Concierge médica privada",
    footerBrandLocation: "en París",
    footerLegal: "Aviso legal",
    footerPrivacy: "Política de privacidad",
    footerCookies: "Configuración de cookies",
    faqQuestion1: "¿Qué es un servicio privado de conserjería médica?",
    faqAnswer1: "Care Privé le ayuda a organizar sus citas, encontrar profesionales adecuados y coordinar su recorrido asistencial. Las decisiones médicas corresponden a los profesionales sanitarios.",
    faqQuestion2: "¿A quién se dirige Care Privé Paris?",
    faqAnswer2: "Acompañamos a particulares y familias, tanto expatriados como residentes locales. También ofrecemos soluciones para empresas y organizaciones.",
    faqQuestion3: "¿Cómo funciona la afiliación?",
    faqAnswer3: "En una primera conversación conocemos sus necesidades y le explicamos cómo funciona el acompañamiento anual.",
    faqQuestion4: "¿En qué zonas prestan servicio?",
    faqAnswer4: "Care Privé actúa principalmente en París, en particular en los distritos 7.º, 8.º, 16.º y 17.º. La red puede extenderse a Neuilly-sur-Seine según la disponibilidad de los profesionales.",
    faqQuestion5: "¿Los médicos hablan inglés?",
    faqAnswer5: "El dominio del francés y del inglés es un criterio de selección de los profesionales sanitarios de la red.",
    faqQuestion6: "¿Care Privé atiende urgencias médicas?",
    faqAnswer6: "Care Privé no sustituye a los servicios de emergencias. En caso de urgencia médica en Francia, llame al 15 o al 112.",
    pageTitle: "Care Privé Paris - Excelencia médica, con absoluta discreción",
    pageDescription: "Care Privé Paris coordina su recorrido de salud en París con atención personalizada, discreción y una red médica seleccionada."
  }
};

const languageStorageKey = "care-prive-paris-language";
function getPreferredLanguage() {
  try {
    const saved = window.localStorage.getItem(languageStorageKey);
    if (["fr", "en", "es"].includes(saved)) return saved;
  } catch {}
  return "fr";
}
function rememberLanguage(language) {
  try { window.localStorage.setItem(languageStorageKey, language); } catch {}
}

function setLanguage(language) {
  const selectedCopy = copy[language] && { ...copy[language], ...window.pageCopy?.[language] };
  if (!selectedCopy) return;

  document.documentElement.lang = language;
  document.title = selectedCopy.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute("content", selectedCopy.pageDescription);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = selectedCopy[element.dataset.i18n];
    if (value !== undefined) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = selectedCopy[element.dataset.i18nAria];
    if (value) element.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = selectedCopy[element.dataset.i18nAlt];
    if (value) element.setAttribute("alt", value);
  });

  document.querySelectorAll(".language-switch [data-lang]").forEach((link) => {
    const isCurrent = link.dataset.lang === language;
    link.classList.toggle("is-current", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

document.querySelectorAll(".language-switch [data-lang]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setLanguage(link.dataset.lang);
    rememberLanguage(link.dataset.lang);
  });
});


const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const reduceMotion = motionPreference.matches;

function syncSmoothScroll() {
  if (motionPreference.matches) {
    smoothScroll?.destroy();
    smoothScroll = null;
    return;
  }
  if (smoothScroll || typeof window.Lenis !== "function") return;
  smoothScroll = new window.Lenis({
    autoRaf: true,
    smoothWheel: true,
    lerp: 0.07,
    wheelMultiplier: 1,
    infinite: false,
    anchors: { offset: -24 }
  });
}

motionPreference.addEventListener("change", syncSmoothScroll);
syncSmoothScroll();

const specialties = document.querySelector(".specialties");
if (specialties) {
  const stage = specialties.querySelector(".specialties__stage");
  const orbit = specialties.querySelector(".specialties__orbit");
  const items = Array.from(specialties.querySelectorAll(".specialties__item"));
  const orbitalLayout = window.matchMedia("(min-width: 850px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
  let orbitFrame = 0;

  function drawOrbit() {
    orbitFrame = 0;
    const bounds = specialties.getBoundingClientRect();
    const height = stage.clientHeight;
    const inset = parseFloat(getComputedStyle(specialties).paddingBlockStart) || 0;
    const distance = bounds.height - height - 2 * inset;
    if (distance <= 0) return;

    const progress = Math.min(1, Math.max(0, (-bounds.top - inset) / distance));
    const radius = height * 1.8;
    const current = .65 + progress * (items.length - 1 - .65);
    orbit.style.setProperty("--orbit-radius", `${radius}px`);

    items.forEach((item, index) => {
      const angle = (index - current) * .16;
      item.style.setProperty("--orbit-x", `${radius * (Math.cos(angle) - 1)}px`);
      item.style.setProperty("--orbit-y", `${radius * Math.sin(angle)}px`);
    });
  }

  function scheduleOrbit() {
    if (orbitalLayout.matches && !orbitFrame) orbitFrame = requestAnimationFrame(drawOrbit);
  }

  function syncOrbitLayout() {
    specialties.classList.toggle("is-orbital", orbitalLayout.matches);
    scheduleOrbit();
  }

  orbitalLayout.addEventListener("change", syncOrbitLayout);
  window.addEventListener("resize", scheduleOrbit);
  window.addEventListener("scroll", scheduleOrbit, { passive: true });
  syncOrbitLayout();
}

function revealHeading(heading) {
  if (motionPreference.matches) return;
  heading.classList.add("editorial-heading-reveal");
}

if ("IntersectionObserver" in window && !reduceMotion) {
  const headings = document.querySelectorAll("main h1, main h2");
  const revealTargets = document.querySelectorAll([
    "[data-reveal], .concierge-page .eyebrow, .hero__content > .eyebrow, .hero__intro, .hero__actions, .hero__tags",
    ".about__eyebrow, .feature-card, .about__portrait",
    ".pathways__eyebrow, .pathways__lead, .pathway-card, .pathway-card__image",
    ".care-services__intro > .eyebrow, .care-services__lead, .care-services__intro > a, .care-service__number, .care-service__copy",
    ".care-process__heading > .eyebrow, .care-process__step, .care-process__photo",
    ".medical-network__label, .medical-network__lead, .medical-network__cta, .medical-network__criterion",
    ".specialties__intro > .eyebrow, .specialties__lead, .specialties__intro > a, .specialties__orbit",
    ".partners__slot, .founders__header .eyebrow, .founders__intro, .founders__portrait, .founders__session, .founders__profiles article, .founders__story > a",
    ".app-preview__visual, .app-preview__copy > .eyebrow, .app-preview__intro, .app-preview__soon, .app-preview__copy > a",
    ".home-faq__intro > .eyebrow, .home-faq__intro > p:not(.eyebrow), .home-faq__aside, .home-faq__item",
    ".final-contact__content > .eyebrow, .final-contact__intro, .final-contact__actions, .site-footer__main > *"
  ].join(","));
  const headingSet = new Set(headings);

  const revealObserver = new IntersectionObserver((entries, observer) => {
    const sectionOrder = new Map();
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      if (target.classList.contains("heading-awaiting")) {
        target.classList.remove("heading-awaiting");
        revealHeading(target);
      } else {
        const section = target.closest("section, footer");
        const order = sectionOrder.get(section) || 0;
        target.style.setProperty("--reveal-delay", `${Math.min(order, 2) * 35}ms`);
        target.classList.add("is-visible");
        sectionOrder.set(section, order + 1);
      }
      observer.unobserve(target);
    });
  }, { rootMargin: "0px 0px 24px 0px" });

  headings.forEach((heading) => {
    const rect = heading.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      revealHeading(heading);
    } else {
      heading.classList.add("heading-awaiting");
      revealObserver.observe(heading);
    }
  });
  revealTargets.forEach((element) => {
    if (headingSet.has(element)) return;
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

const parallaxImages = document.querySelectorAll("[data-parallax]");
if (parallaxImages.length && !reduceMotion) {
  let parallaxFrame = 0;
  const updateParallax = () => {
    parallaxFrame = 0;
    const viewportHeight = window.innerHeight || 1;
    parallaxImages.forEach((image) => {
      const frame = image.closest(".pathway-card__image");
      const row = image.closest(".pathway-row");
      if (!frame || !row) return;
      const bounds = frame.getBoundingClientRect();
      const progress = (viewportHeight / 2 - (bounds.top + bounds.height / 2)) / viewportHeight;
      const direction = row.classList.contains("pathway-row--individual") ? 1 : -1;
      image.style.setProperty("--parallax-x", `${Math.max(-46, Math.min(46, progress * 74 * direction))}px`);
    });
  };
  const requestParallaxUpdate = () => {
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
  };
  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate);
  requestParallaxUpdate();
}


setLanguage(getPreferredLanguage());
window.addEventListener("pageshow", (event) => {
  if (event.persisted) setLanguage(getPreferredLanguage());
});
window.addEventListener("storage", (event) => {
  if (event.key === languageStorageKey) setLanguage(getPreferredLanguage());
});

// Keep the existing navigation above every section, without changing hero layout.
(()=>{const header=document.querySelector(".site-header");if(!header)return;const anchor=document.createElement("div");anchor.className="site-header-placeholder";anchor.setAttribute("aria-hidden","true");anchor.hidden=true;header.before(anchor);let frame=0;function sync(){frame=0;header.classList.remove("site-header--fixed");anchor.before(header);anchor.hidden=true;const style=getComputedStyle(header),rect=header.getBoundingClientRect(),flow=style.position!=="absolute"&&style.position!=="fixed";const top=flow?Math.max(0,parseFloat(style.marginTop)||0):Math.max(0,parseFloat(style.top)||20);if(flow){anchor.style.height=rect.height+"px";anchor.style.marginTop=style.marginTop;anchor.style.marginBottom=style.marginBottom;anchor.style.gridArea=style.gridArea;anchor.style.alignSelf=style.alignSelf;anchor.hidden=false}document.body.append(header);header.classList.add("site-header--fixed");header.style.setProperty("--header-top",top+"px");document.documentElement.style.setProperty("--header-scroll-offset",(Math.ceil(header.getBoundingClientRect().height)+top+16)+"px")}function schedule(){if(!frame)frame=requestAnimationFrame(sync)}sync();window.addEventListener("resize",schedule,{passive:true});document.fonts?.ready.then(schedule);new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});})();

/* Shared ambient light: identical approved homepage treatment, clipped independently of content. */
(()=>{
 const selector="main :is(.final-contact,.concierge-annual,.concierge-privacy,.individual-membership,.individual-audience,.pro-hotel,.spec-other,.network-language,.about-vision,.app-security,.app-brand-visual,.app-preview__visual,.home-faq__aside)";
 const sections=[...document.querySelectorAll(selector+", main .concierge-continuous-dark")].filter(section=>!section.matches(".concierge-continuous-dark > .concierge-annual, .concierge-continuous-dark > .concierge-privacy"));
 const pairs=[];
 const original=document.querySelector(".home-page #reseau-medical");
 const originalLight=original?.querySelector(".medical-network__light");
 if(originalLight)pairs.push([original,originalLight]);
 for(const section of sections){
  if(section.closest("footer") || section.matches(".final-contact, .app-security"))continue;
  const clip=document.createElement("div"),light=document.createElement("div");
  clip.className="site-ambient-clip";clip.setAttribute("aria-hidden","true");
  light.className="site-ambient-light";clip.append(light);section.append(clip);pairs.push([section,light]);
 }
 if(!pairs.length)return;
 const motion=matchMedia("(prefers-reduced-motion: reduce)");
 let frame=0;
 function draw(){
  frame=0;
  const vh=innerHeight||1;
  for(const [section,light] of pairs){
   if(motion.matches){light.style.removeProperty("--network-light-x");light.style.removeProperty("--network-light-y");continue}
   const rect=section.getBoundingClientRect();
   if(rect.bottom<0||rect.top>vh)continue;
   const progress=Math.max(-1,Math.min(1,(vh/2-rect.top-rect.height/2)/((vh+rect.height)/2)));
   light.style.setProperty("--network-light-x",(progress*30).toFixed(2)+"px");
   light.style.setProperty("--network-light-y",(progress*48).toFixed(2)+"px");
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});motion.addEventListener("change",schedule);schedule();
})();

/* Shared closing CTA: restrained photographic parallax, independent of ambient lighting. */
(()=>{
 const section=document.querySelector("main :is(.final-contact,.app-security)");
 if(!section)return;
 const motion=matchMedia("(prefers-reduced-motion: reduce)");
 let frame=0;
 function draw(){
  frame=0;
  if(motion.matches){section.style.removeProperty("--final-photo-y");return}
  const rect=section.getBoundingClientRect(),vh=innerHeight||1;
  if(rect.bottom<0||rect.top>vh)return;
  const progress=Math.max(-1,Math.min(1,(vh/2-rect.top-rect.height/2)/((vh+rect.height)/2)));
  const amplitude=innerWidth<850?20:40;
  section.style.setProperty("--final-photo-y",(-progress*amplitude).toFixed(2)+"px");
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});motion.addEventListener("change",schedule);schedule();
})();

/* Homepage header appearance only; leave the shared fixed-header geometry untouched. */
(()=>{
 if(!document.body.classList.contains("home-page"))return;
 const header=document.querySelector(".site-header"),logo=header?.querySelector(".brand img");
 if(!header||!logo)return;
 const normal=logo.getAttribute("src"),light="/assets/logo-care-prive-ivoire.svg";
 let frame=0;
 function sync(){
  frame=0;
  if(document.documentElement.classList.contains("mobile-drawer-locked"))return;
  const atTop=window.scrollY<=12;
  header.classList.toggle("is-home-at-top",atTop);
  const next=atTop?light:normal;
  if(logo.getAttribute("src")!==next)logo.setAttribute("src",next);
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
 addEventListener("scroll",schedule,{passive:true});
 addEventListener("pageshow",schedule);
 new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 sync();
})();

/* Fit the homepage CTA beam to the exact responsive pill geometry. */
(()=>{const svg=document.querySelector("body.home-page .home-cta-beam");if(!svg)return;const fit=()=>{const w=svg.clientWidth,h=svg.clientHeight;if(!w||!h)return;for(const rect of svg.querySelectorAll("rect")){rect.setAttribute("width",w-1.5);rect.setAttribute("height",h-1.5);rect.setAttribute("rx",(h-1.5)/2);rect.setAttribute("ry",(h-1.5)/2)}};fit();new ResizeObserver(fit).observe(svg)})();
