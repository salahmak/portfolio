import type { Language } from './languages';

// Interface strings. Page content (bio, experience, projects...) lives in src/data/portfolio.<lang>.json.
// French typography: a non-breaking space (\u00a0) goes before ? ! : and inside « ».

const en = {
  meta: {
    title: 'Salah Makdour - AI Engineer',
    description:
      'Salah Eddine Makdour, freelance AI engineer building LLM applications, agents and computer vision, plus the full-stack products around them. Available for projects and remote roles.',
  },
  nav: { work: 'Work', skills: 'Skills', log: 'Log', about: 'About', bookCall: 'Book a call', openMenu: 'Open menu', closeMenu: 'Close menu' },
  theme: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
  switchLanguage: 'Switch language to',
  hero: { est: 'Est. 2020', status: 'Status', location: 'Location', response: 'Response', focus: 'Focus', coreStack: 'Core stack: ' },
  categories: { CLIENT: 'Client', PRODUCT: 'Product', ACADEMIC: 'Academic' },
  projects: {
    label: 'Work',
    title: 'Selected case studies',
    caseTag: 'CASE',
    liveDemo: 'Live demo ↗',
    source: 'Source ↗',
    dataset: 'Dataset ↗',
    demoShort: 'Demo ↗',
    nudge: 'Have a similar problem to solve?',
    letsTalk: "Let's talk →",
    archive: 'More work / Archive',
  },
  skills: { label: 'Capabilities', title: 'What I work with' },
  experience: { label: 'Log', title: 'Experience', education: 'Training / Education' },
  about: { label: 'About', title: 'The person behind the work' },
  testimonials: { label: 'Proof', title: 'What clients say' },
  contact: {
    label: 'Contact',
    title: 'Have a project in mind?',
    body: "Tell me what you're building and where it hurts. I'll reply with an honest assessment of how I can help, usually within a day. No forms, no gatekeeping: one email starts the conversation.",
    status: 'Status',
    phone: 'Phone',
    basedIn: 'Based in',
  },
  footer: { builtBy: 'Designed & built by hand', place: 'Algiers, DZ', email: 'Email', top: 'Top ↑', backToTop: 'Back to top' },
};

export type UIStrings = typeof en;

const fr: UIStrings = {
  meta: {
    title: 'Salah Makdour - Ingénieur IA',
    description:
      'Salah Eddine Makdour, ingénieur IA freelance\u00a0: applications LLM, agents et vision par ordinateur, ainsi que les produits full-stack qui les entourent. Disponible pour des projets et des postes à distance.',
  },
  nav: { work: 'Projets', skills: 'Compétences', log: 'Parcours', about: 'À propos', bookCall: 'Réserver un appel', openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu' },
  theme: { toDark: 'Passer en mode sombre', toLight: 'Passer en mode clair' },
  switchLanguage: 'Changer la langue\u00a0:',
  hero: { est: 'Depuis 2020', status: 'Statut', location: 'Localisation', response: 'Réponse', focus: 'Domaines', coreStack: 'Stack principale\u00a0: ' },
  categories: { CLIENT: 'Client', PRODUCT: 'Produit', ACADEMIC: 'Académique' },
  projects: {
    label: 'Projets',
    title: 'Études de cas',
    caseTag: 'CAS',
    liveDemo: 'Démo en ligne ↗',
    source: 'Code source ↗',
    dataset: 'Jeu de données ↗',
    demoShort: 'Démo ↗',
    nudge: 'Un problème similaire à résoudre\u00a0?',
    letsTalk: 'Parlons-en →',
    archive: 'Autres projets / Archives',
  },
  skills: { label: 'Compétences', title: 'Mes outils' },
  experience: { label: 'Parcours', title: 'Expérience', education: 'Formation' },
  about: { label: 'À propos', title: 'Derrière les projets' },
  testimonials: { label: 'Références', title: 'Ce qu’en disent mes clients' },
  contact: {
    label: 'Contact',
    title: 'Un projet en tête\u00a0?',
    body: 'Dites-moi ce que vous construisez et ce qui bloque. Je vous répondrai avec une évaluation honnête de ce que je peux apporter, généralement sous 24\u00a0h. Pas de formulaire, pas d’intermédiaire\u00a0: un simple e-mail suffit pour lancer la conversation.',
    status: 'Statut',
    phone: 'Téléphone',
    basedIn: 'Basé à',
  },
  footer: { builtBy: 'Conçu et développé à la main', place: 'Alger, DZ', email: 'E-mail', top: 'Haut ↑', backToTop: 'Retour en haut' },
};

export const UI: Record<Language, UIStrings> = { en, fr };
