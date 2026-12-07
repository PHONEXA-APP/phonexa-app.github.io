/** Datos de autoría para el portafolio. Ajustables con variables de entorno en el build. */
export const AUTHOR = {
  name: 'Leonardo Martínez M.',
  initials: 'LM',
  role: 'Backend Software Engineer',
  github: 'https://github.com/Leonardo-Martinez-M',
  repo: 'https://github.com/Leonardo-Martinez-M/PHONEXA-PWA',
  mobileRepo: 'https://github.com/Leonardo-Martinez-M/APP_MOVIL_PHONEXA',
};

/** Compañeros de trabajo que colaboraron en el desarrollo de Phonexa. */
export const COLLABORATORS = [
  { handle: 'IngEsau', url: 'https://github.com/IngEsau' },
  { handle: 'IngGabrielGonzalez99', url: 'https://github.com/IngGabrielGonzalez99' },
];

export const STUDIO = {
  name: 'CARRNOTAURUS',
  url: (import.meta.env.VITE_CARRNOTAURUS_URL as string | undefined) || '',
};
