// ====================================================
// SITE CONFIG — Edit this file to customize per client
// ====================================================

export const siteConfig = {
  // Company info
  companyName: 'BuildPro',
  tagline: 'Construction & Renovatie',
  phone: '+31 6 12345678',
  email: 'info@buildpro.nl',
  address: 'Keizersgracht 123, 1015 CJ Amsterdam',
  kvk: '12345678',
  btw: 'NL123456789B01',
  foundedYear: 2002,

  // Branding
  logo: null, // Path to logo image, or null to use text logo
  primaryColor: '#1B3A4B',
  accentColor: '#E8A838',

  // Stats (shown in hero & about)
  stats: {
    yearsExperience: 24,
    projectsCompleted: 500,
    happyClients: 480,
    certifications: 12,
    googleRating: 4.9,
  },

  // Service area cities
  serviceAreas: [
    'Amsterdam', 'Rotterdam', 'Utrecht', 'Den Haag',
    'Haarlem', 'Almere', 'Zaandam', 'Amstelveen',
  ],

  // Social media
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    google: 'https://google.com',
  },

  // Default language
  defaultLang: 'nl',

  // Projects data
  projects: [
    {
      id: 1,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      beforeImage: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
      location: 'Amsterdam',
      year: '2024',
      duration: '8 maanden',
      title: { nl: 'Villa Nieuwbouw Amstelveen', fr: 'Villa Neuve Amstelveen', en: 'New Villa Amstelveen' },
      description: {
        nl: 'Moderne villa met duurzame materialen en slimme domotica.',
        fr: 'Villa moderne avec matériaux durables et domotique intelligente.',
        en: 'Modern villa with sustainable materials and smart home automation.',
      },
    },
    {
      id: 2,
      category: 'renovation',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      beforeImage: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80',
      location: 'Utrecht',
      year: '2024',
      duration: '4 maanden',
      title: { nl: 'Grachtenpand Renovatie', fr: 'Rénovation Maison de Canal', en: 'Canal House Renovation' },
      description: {
        nl: 'Volledige renovatie met behoud van historisch karakter.',
        fr: 'Rénovation complète en préservant le caractère historique.',
        en: 'Complete renovation preserving historical character.',
      },
    },
    {
      id: 3,
      category: 'commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      beforeImage: null,
      location: 'Rotterdam',
      year: '2023',
      duration: '12 maanden',
      title: { nl: 'Kantoorpand Zuidas', fr: 'Immeuble de Bureaux Zuidas', en: 'Zuidas Office Building' },
      description: {
        nl: 'Modern kantoorcomplex met BREEAM-Excellent certificering.',
        fr: 'Complexe de bureaux moderne avec certification BREEAM-Excellent.',
        en: 'Modern office complex with BREEAM-Excellent certification.',
      },
    },
    {
      id: 4,
      category: 'interior',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      beforeImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      location: 'Den Haag',
      year: '2024',
      duration: '3 maanden',
      title: { nl: 'Luxe Keuken & Badkamer', fr: 'Cuisine & Salle de Bain Luxe', en: 'Luxury Kitchen & Bathroom' },
      description: {
        nl: 'High-end interieurafwerking met Italiaans marmer en maatwerk.',
        fr: 'Finitions intérieures haut de gamme avec marbre italien et sur mesure.',
        en: 'High-end interior finishing with Italian marble and custom work.',
      },
    },
    {
      id: 5,
      category: 'residential',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      beforeImage: null,
      location: 'Haarlem',
      year: '2023',
      duration: '10 maanden',
      title: { nl: 'Duurzame Woning Haarlem', fr: 'Maison Durable Haarlem', en: 'Sustainable Home Haarlem' },
      description: {
        nl: 'Energieneutraal woonhuis met zonnepanelen en warmtepomp.',
        fr: 'Maison à énergie neutre avec panneaux solaires et pompe à chaleur.',
        en: 'Energy-neutral home with solar panels and heat pump.',
      },
    },
    {
      id: 6,
      category: 'renovation',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      beforeImage: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80',
      location: 'Amsterdam',
      year: '2024',
      duration: '5 maanden',
      title: { nl: 'Appartement Transformatie', fr: 'Transformation Appartement', en: 'Apartment Transformation' },
      description: {
        nl: 'Van verouderd appartement naar modern stadspaleis.',
        fr: 'D\'un appartement vétuste à un palais urbain moderne.',
        en: 'From outdated apartment to modern city palace.',
      },
    },
  ],

  // Testimonials
  testimonials: [
    {
      name: 'Jan van der Berg',
      location: 'Amsterdam',
      rating: 5,
      avatar: null,
      text: {
        nl: 'Fantastisch werk! Onze verbouwing is perfect verlopen. Alles op tijd en binnen budget opgeleverd. Zeer aan te raden.',
        fr: 'Travail fantastique ! Notre rénovation s\'est parfaitement déroulée. Tout livré à temps et dans le budget.',
        en: 'Fantastic work! Our renovation went perfectly. Everything delivered on time and within budget.',
      },
    },
    {
      name: 'Sophie de Vries',
      location: 'Utrecht',
      rating: 5,
      avatar: null,
      text: {
        nl: 'Van begin tot eind professioneel begeleid. De communicatie was uitstekend en het resultaat overtreft onze verwachtingen.',
        fr: 'Accompagnés professionnellement du début à la fin. La communication était excellente et le résultat dépasse nos attentes.',
        en: 'Professionally guided from start to finish. Communication was excellent and the result exceeds our expectations.',
      },
    },
    {
      name: 'Mark Jansen',
      location: 'Rotterdam',
      rating: 5,
      avatar: null,
      text: {
        nl: 'Derde keer dat we met hen werken. Altijd betrouwbaar, altijd kwaliteit. Ons hele netwerk verwijzen we door.',
        fr: 'Troisième fois que nous travaillons avec eux. Toujours fiables, toujours de qualité.',
        en: 'Third time working with them. Always reliable, always quality. We refer our entire network.',
      },
    },
    {
      name: 'Lisa Bakker',
      location: 'Den Haag',
      rating: 4,
      avatar: null,
      text: {
        nl: 'Onze nieuwe keuken is prachtig geworden. Het team was vriendelijk en heeft alles netjes achtergelaten.',
        fr: 'Notre nouvelle cuisine est magnifique. L\'équipe était sympathique et a tout laissé propre.',
        en: 'Our new kitchen turned out beautiful. The team was friendly and left everything clean.',
      },
    },
  ],

  // Blog posts
  blogPosts: [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
      date: '2024-11-15',
      readTime: 5,
      title: {
        nl: '10 Tips voor een Succesvolle Verbouwing',
        fr: '10 Conseils pour une Rénovation Réussie',
        en: '10 Tips for a Successful Renovation',
      },
      excerpt: {
        nl: 'Planning is het halve werk. Ontdek onze top 10 tips om uw verbouwing soepel te laten verlopen.',
        fr: 'La planification fait la moitié du travail. Découvrez nos 10 meilleurs conseils.',
        en: 'Planning is half the work. Discover our top 10 tips for a smooth renovation.',
      },
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
      date: '2024-10-28',
      readTime: 4,
      title: {
        nl: 'Duurzaam Bouwen: Wat Zijn de Voordelen?',
        fr: 'Construction Durable : Quels Sont les Avantages ?',
        en: 'Sustainable Building: What Are the Benefits?',
      },
      excerpt: {
        nl: 'Energiezuinig bouwen bespaart niet alleen geld, maar is ook beter voor het milieu.',
        fr: 'La construction éco-énergétique permet d\'économiser de l\'argent et protège l\'environnement.',
        en: 'Energy-efficient building saves money and is better for the environment.',
      },
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=800&q=80',
      date: '2024-10-10',
      readTime: 6,
      title: {
        nl: 'De Kosten van Nieuwbouw in 2025',
        fr: 'Les Coûts de la Construction Neuve en 2025',
        en: 'The Cost of New Construction in 2025',
      },
      excerpt: {
        nl: 'Wat kost een nieuwbouwhuis? Wij geven u een eerlijk overzicht van de huidige bouwkosten.',
        fr: 'Combien coûte une maison neuve ? Nous vous donnons un aperçu honnête des coûts actuels.',
        en: 'What does a new build cost? We give you an honest overview of current construction costs.',
      },
    },
  ],

  // Cost estimator rates (per m²)
  estimatorRates: {
    residential: { standard: 1400, premium: 1800, luxury: 2400 },
    renovation: { standard: 800, premium: 1200, luxury: 1800 },
    commercial: { standard: 1200, premium: 1600, luxury: 2200 },
    interior: { standard: 600, premium: 900, luxury: 1400 },
    roofing: { standard: 120, premium: 180, luxury: 260 },
  },
}
