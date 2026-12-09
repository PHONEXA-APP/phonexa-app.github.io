const base = import.meta.env.BASE_URL;

/** Datos de autoría para el portafolio. */
export const AUTHOR = {
  name: 'Leonardo Martínez M.',
  title: 'Ing. Leonardo Martínez M.',
  initials: 'LM',
  role: 'Backend Software Engineer',
  photo: `${base}team/leonardo.webp`,
  github: 'https://github.com/Leonardo-Martinez-M',
  repo: 'https://github.com/PHONEXA-APP/phonexa-app.github.io',
};

/** Compañeros de trabajo que colaboraron en el desarrollo de Phonexa. */
export const COLLABORATORS = [
  { name: 'Esaú', handle: 'IngEsau', url: 'https://github.com/IngEsau', photo: `${base}team/esau.webp` },
  {
    name: 'Gabriel González',
    handle: 'IngGabrielGonzalez99',
    url: 'https://github.com/IngGabrielGonzalez99',
    photo: `${base}team/gabriel.webp`,
  },
];
