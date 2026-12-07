/**
 * Alfabeto aeronáutico OTAN.
 *
 * Antes vivía en la base de datos del backend (`prisma/seed.ts` de BACKEND_PHONEXA) y se
 * descargaba con `GET /aeronautical-alphabet`. Ahora viaja dentro de la app: los íconos y
 * audios están en `public/alphabet/` y el service worker los precachea en la instalación.
 */
export type AlphabetCard = {
  id: number;
  letter: string;
  word: string;
  pronunciation: string;
  icon: string;
  audio: string;
};

const RAW: Array<[word: string, pronunciation: string, slug: string]> = [
  ['Alpha', 'Al-fa', 'alpha'],
  ['Bravo', 'Bra-vo', 'bravo'],
  ['Charlie', 'Char-li', 'charlie'],
  ['Delta', 'Del-ta', 'delta'],
  ['Echo', 'Ek-o', 'echo'],
  ['Foxtrot', 'Foks-trot', 'foxtrot'],
  ['Golf', 'Golf', 'golf'],
  ['Hotel', 'Ho-tel', 'hotel'],
  ['India', 'In-di-a', 'india'],
  ['Juliet', 'Dzu-li-et', 'juliet'],
  ['Kilo', 'Ki-lo', 'kilo'],
  ['Lima', 'Li-ma', 'lima'],
  ['Mike', 'Mai-k', 'mike'],
  ['November', 'No-vem-ber', 'november'],
  ['Oscar', 'Os-kar', 'oscar'],
  ['Papa', 'Pa-pa', 'papa'],
  ['Quebec', 'Ke-bek', 'quebec'],
  ['Romeo', 'Ro-mi-o', 'romeo'],
  ['Sierra', 'Si-er-ra', 'sierra'],
  ['Tango', 'Tang-go', 'tango'],
  ['Uniform', 'Yu-ni-form', 'uniform'],
  ['Victor', 'Vik-tor', 'victor'],
  ['Whiskey', 'Wis-ki', 'whiskey'],
  ['X-ray', 'Eks-rei', 'xray'],
  ['Yankee', 'Yang-ki', 'yankee'],
  ['Zulu', 'Zu-lu', 'zulu'],
];

const base = import.meta.env.BASE_URL;

export const ALPHABET: AlphabetCard[] = RAW.map(([word, pronunciation, slug], i) => ({
  id: i + 1,
  letter: word.charAt(0),
  word,
  pronunciation,
  icon: `${base}alphabet/icons/${slug}.svg`,
  audio: `${base}alphabet/sounds/${slug}.mp3`,
}));
