import { PictureName } from '../art/types';
import { Card, CardSize, ColourName } from '../cards/types';
import { Contrast } from '../rounds/types';
import { Noun, TraitQuestions, Words } from './models';

const noun = (one: string, the: string, many: string): Noun => ({
  one,
  the,
  many,
  bare: one.replace(/^(en|et) /, ''),
});

const nouns: Readonly<Record<PictureName, Noun>> = {
  chick: noun('en kylling', 'kyllingen', 'kyllinger'),
  cat: noun('en kat', 'katten', 'katte'),
  dog: noun('en hund', 'hunden', 'hunde'),
  rabbit: noun('en kanin', 'kaninen', 'kaniner'),
  cow: noun('en ko', 'koen', 'køer'),
  pig: noun('en gris', 'grisen', 'grise'),
  sheep: noun('et får', 'fåret', 'får'),
  horse: noun('en hest', 'hesten', 'heste'),
  duck: noun('en and', 'anden', 'ænder'),
  hen: noun('en høne', 'hønen', 'høns'),
  mouse: noun('en mus', 'musen', 'mus'),
  frog: noun('en frø', 'frøen', 'frøer'),
  fish: noun('en fisk', 'fisken', 'fisk'),
  bear: noun('en bjørn', 'bjørnen', 'bjørne'),
  owl: noun('en ugle', 'uglen', 'ugler'),
  hedgehog: noun('et pindsvin', 'pindsvinet', 'pindsvin'),
  fox: noun('en ræv', 'ræven', 'ræve'),
  lion: noun('en løve', 'løven', 'løver'),
  elephant: noun('en elefant', 'elefanten', 'elefanter'),
  giraffe: noun('en giraf', 'giraffen', 'giraffer'),
  monkey: noun('en abe', 'aben', 'aber'),
  penguin: noun('en pingvin', 'pingvinen', 'pingviner'),
  whale: noun('en hval', 'hvalen', 'hvaler'),
  turtle: noun('en skildpadde', 'skildpadden', 'skildpadder'),
  bee: noun('en bi', 'bien', 'bier'),
  butterfly: noun('en sommerfugl', 'sommerfuglen', 'sommerfugle'),
  snail: noun('en snegl', 'sneglen', 'snegle'),
  crab: noun('en krabbe', 'krabben', 'krabber'),
  apple: noun('et æble', 'æblet', 'æbler'),
  banana: noun('en banan', 'bananen', 'bananer'),
  strawberry: noun('et jordbær', 'jordbærret', 'jordbær'),
  pear: noun('en pære', 'pæren', 'pærer'),
  carrot: noun('en gulerod', 'guleroden', 'gulerødder'),
  cake: noun('en kage', 'kagen', 'kager'),
  icecream: noun('en is', 'isen', 'is'),
  cheese: noun('en ost', 'osten', 'oste'),
  car: noun('en bil', 'bilen', 'biler'),
  bus: noun('en bus', 'bussen', 'busser'),
  train: noun('et tog', 'toget', 'tog'),
  boat: noun('en båd', 'båden', 'både'),
  plane: noun('et fly', 'flyet', 'fly'),
  rocket: noun('en raket', 'raketten', 'raketter'),
  ball: noun('en bold', 'bolden', 'bolde'),
  balloon: noun('en ballon', 'ballonen', 'balloner'),
  drum: noun('en tromme', 'trommen', 'trommer'),
  bell: noun('en klokke', 'klokken', 'klokker'),
  hat: noun('en hat', 'hatten', 'hatte'),
  shoe: noun('en sko', 'skoen', 'sko'),
  sock: noun('en sok', 'sokken', 'sokker'),
  shirt: noun('en trøje', 'trøjen', 'trøjer'),
  cup: noun('en kop', 'koppen', 'kopper'),
  umbrella: noun('en paraply', 'paraplyen', 'paraplyer'),
  key: noun('en nøgle', 'nøglen', 'nøgler'),
  bed: noun('en seng', 'sengen', 'senge'),
  sun: noun('en sol', 'solen', 'sole'),
  cloud: noun('en sky', 'skyen', 'skyer'),
  tree: noun('et træ', 'træet', 'træer'),
  fir: noun('et grantræ', 'grantræet', 'grantræer'),
  flower: noun('en blomst', 'blomsten', 'blomster'),
  mushroom: noun('en svamp', 'svampen', 'svampe'),
  leaf: noun('et blad', 'bladet', 'blade'),
  cactus: noun('en kaktus', 'kaktussen', 'kaktusser'),
  shell: noun('en musling', 'muslingen', 'muslinger'),
  snowflake: noun('et snefnug', 'snefnugget', 'snefnug'),
  snowman: noun('en snemand', 'snemanden', 'snemænd'),
  house: noun('et hus', 'huset', 'huse'),
  barn: noun('en stald', 'stalden', 'stalde'),
  basket: noun('en kurv', 'kurven', 'kurve'),
  garage: noun('en garage', 'garagen', 'garager'),
  cupboard: noun('et skab', 'skabet', 'skabe'),
  circle: noun('en cirkel', 'cirklen', 'cirkler'),
  square: noun('en firkant', 'firkanten', 'firkanter'),
  triangle: noun('en trekant', 'trekanten', 'trekanter'),
  star: noun('en stjerne', 'stjernen', 'stjerner'),
  heart: noun('et hjerte', 'hjertet', 'hjerter'),
  diamond: noun('en diamant', 'diamanten', 'diamanter'),
  moon: noun('en måne', 'månen', 'måner'),
  cross: noun('et kryds', 'krydset', 'krydser'),
  egg: noun('et æg', 'ægget', 'æg'),
  rectangle: noun('et rektangel', 'rektanglet', 'rektangler'),
};

const numbers = ['ingen', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti'];

const calls: Words['calls'] = {
  cow: 'muh',
  cat: 'miav',
  dog: 'vov, vov',
  pig: 'øf, øf',
  sheep: 'mæh',
  duck: 'rap, rap',
  hen: 'gok, gok',
  horse: 'vrinsk',
  mouse: 'piv, piv',
  frog: 'kvæk',
  owl: 'uhu, uhu',
  lion: 'roar',
  bee: 'summ, summ',
  chick: 'pip, pip',
};

const traits: TraitQuestions = {
  fly: 'Hvad kan flyve?',
  swim: 'Hvem kan svømme?',
  eat: 'Hvad kan man spise?',
  wear: 'Hvad kan man tage på?',
  ride: 'Hvad kan man rejse med?',
  sky: 'Hvad er oppe på himlen?',
  cold: 'Hvad er koldt?',
  sound: 'Hvad kan sige en lyd?',
};

const contrasts: Readonly<Record<Contrast, string>> = {
  biggest: 'Find den største.',
  smallest: 'Find den mindste.',
  middle: 'Find den mellemste. Ikke den største og ikke den mindste.',
  tallest: 'Find det højeste tårn.',
  lowest: 'Find det laveste tårn.',
  longest: 'Find det længste tog.',
  shortest: 'Find det korteste tog.',
};

/** Danish colours by use: "bilen er rød", "huset er rødt", "den røde bil". */
const colours: Readonly<
  Record<ColourName, readonly [common: string, neuter: string, bent: string]>
> = {
  red: ['rød', 'rødt', 'røde'],
  orange: ['orange', 'orange', 'orange'],
  yellow: ['gul', 'gult', 'gule'],
  green: ['grøn', 'grønt', 'grønne'],
  blue: ['blå', 'blåt', 'blå'],
  purple: ['lilla', 'lilla', 'lilla'],
  pink: ['lyserød', 'lyserødt', 'lyserøde'],
  white: ['hvid', 'hvidt', 'hvide'],
};

const sizes: Readonly<Record<CardSize, string>> = { 1: 'lille', 2: 'mellemste', 3: 'store' };

const isNeuter = (picture: PictureName): boolean => nouns[picture].one.startsWith('et ');

const colour = (name: ColourName): string => colours[name][0];

function name(card: Card): string {
  switch (card.kind) {
    case 'picture': {
      const described = [
        card.size ? sizes[card.size] : '',
        card.upsideDown ? 'omvendte' : '',
        card.colour ? colours[card.colour][2] : '',
      ].filter(Boolean);
      const { the, bare } = nouns[card.picture];
      if (!described.length) return the;
      return `${isNeuter(card.picture) ? 'det' : 'den'} ${described.join(' ')} ${bare}`;
    }
    case 'dots':
    case 'digit':
      return numbers[card.count];
    case 'group':
      return amount(card.picture, card.count);
    case 'tower':
      return card.blocks === 1 ? 'en klods' : `et tårn med ${numbers[card.blocks]} klodser`;
    case 'train':
      return card.wagons === 1 ? 'et tog med en vogn' : `et tog med ${numbers[card.wagons]} vogne`;
    case 'part':
      return `en brik med ${nouns[card.picture].the}`;
  }
}

const capital = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

const amount = (picture: PictureName, count: number): string =>
  count === 1 ? nouns[picture].one : `${numbers[count]} ${nouns[picture].many}`;

export const DANISH: Words = {
  locale: 'da',
  nouns,
  numbers,
  calls,
  rhymes: [
    ['cat', 'hat'],
    ['mouse', 'house'],
    ['cow', 'shoe'],
    ['pig', 'icecream'],
    ['cloud', 'plane'],
    ['plane', 'umbrella'],
  ],
  questions: {
    find: ({ card }) => `Hvor er ${name(card)}?`,
    findBoth: ({ cards: [one, other] }) => `Find ${name(one)} og ${name(other)}.`,
    findAll: ({ picture, colour: paint }) =>
      `Find alle de ${colours[paint][2]} ${nouns[picture].many}.`,
    trait: ({ trait }) => traits[trait],
    says: ({ friend }) => `Hvem siger ${calls[friend]}?`,
    contrast: ({ contrast }) => contrasts[contrast],
    howMany: ({ picture }) => `Hvor mange ${nouns[picture].many} er der?`,
    most: ({ picture }) => `Hvor er der flest ${nouns[picture].many}?`,
    fewest: ({ picture }) => `Hvor er der færrest ${nouns[picture].many}?`,
    number: ({ count }) => `Hvor er tallet ${count === 1 ? 'et' : numbers[count]}?`,
    next: () => 'Hvad kommer nu?',
    missing: () => 'Hvad mangler?',
    odd: () => 'Hvem passer ikke ind?',
    pairs: () => 'Find to, der er ens.',
    echo: () => 'Lyt til orkestret.',
    gone: ({ friends }) => (friends ? 'En er væk. Hvem var det?' : 'Noget er væk. Hvad var det?'),
    goesWith: ({ picture }) => `Hvad hører sammen med ${nouns[picture].the}?`,
    rhymes: ({ picture }) => `Hvad rimer på ${nouns[picture].bare}?`,
    shapes: () => 'Læg formerne, hvor de passer.',
    shadows: () => 'Find skyggerne.',
    hats: () => 'Giv alle en hat, der passer.',
    order: () => 'Byg en trappe fra lav til høj.',
    sort: () => 'Ryd op. Læg tingene, hvor de hører til.',
    puzzle: ({ picture }) => `Saml billedet af ${nouns[picture].the}.`,
    feed: ({ friend, food, count }) =>
      `${capital(nouns[friend].the)} er sulten. Giv den ${amount(food, count)}.`,
    hide: ({ friend }) => `Hvor er ${nouns[friend].the}?`,
    paint: ({ picture, colour: paint }) =>
      `Mal ${nouns[picture].the} ${colours[paint][isNeuter(picture) ? 1 : 0]}.`,
    walk: () => 'Hjælp mig hjem. Følg stien med fingeren.',
    write: ({ sign }) =>
      `Følg stregen. Det er ${/\d/.test(sign) ? `tallet ${sign === '1' ? 'et' : numbers[+sign]}` : `bogstavet ${sign}`}.`,
    draw: ({ figure }) => `Følg stregen. Det er ${nouns[figure].one}.`,
  },
  name,
  colour,
  praise: ['Ja!', 'Godt klaret!', 'Du kan!', 'Flot!', 'Hurra!'],
  thatIs: (card) => `Det er ${name(card)}.`,
  yes: (card) => `Ja! ${capital(name(card))}!`,
  hello: 'Hej! Jeg hedder Pip. Kom og leg!',
  tapTheEgg: 'Bank, bank. Tryk på ægget!',
  chooseALand: 'Hvor skal vi hen?',
  chooseALevel: 'Vælg et æg.',
  look: 'Kig godt efter.',
  yourTurn: 'Nu er det dig!',
  tryAgain: 'Lyt en gang til.',
  notHere: 'Ikke her!',
  wellDone: 'Du klarede det! Tryk på ægget!',
  hiding: (friend) => `Se! ${capital(nouns[friend].the)} gemmer sig.`,
  foundYou: (friend) => `Der er ${nouns[friend].the}!`,
  isGone: (picture) => `${capital(nouns[picture].the)} var væk!`,
  enough: (count) => `Det er ${numbers[count]}. Det er nok!`,
  stillHungry: (friend) => `${capital(nouns[friend].the)} vil have mere.`,
  thankYou: (friend) => `Mums! ${capital(nouns[friend].the)} siger tak.`,
  mixed: (one, other, made) =>
    `${capital(colour(one))} og ${colour(other)} bliver til ${colour(made)}!`,
  painted: (picture, paint) => {
    const article = isNeuter(picture) ? 'Et' : 'En';
    return `${article} ${colours[paint][isNeuter(picture) ? 1 : 0]} ${nouns[picture].bare}!`;
  },
  movedIn: (friend) => `Se! ${capital(nouns[friend].one)}! Den vil gerne bo her.`,
  grew: (picture) => `Se! ${capital(nouns[picture].one)}!`,
  labels: {
    home: 'Hjem',
    back: 'Tilbage',
    again: 'Sig det igen',
    next: 'Videre',
    done: 'Færdig',
    egg: 'Æg',
    bucket: 'Spand',
    hiddenCard: 'Skjult kort',
    step: 'Tag et skridt',
    gap: 'Tom plads',
    place: (card) => `Plads til ${name(card)}`,
    pot: (paint) => `${capital(colour(paint))} maling`,
    level: (number) => `Bane ${number}`,
    levelDone: (number) => `Bane ${number}, klaret`,
    levelLocked: (number) => `Bane ${number}, ikke åben endnu`,
    progress: (done, total) => `${done} af ${total} klaret`,
    grownUps: 'Voksne',
    hold: 'Hold nede for voksne',
    language: 'Sprog',
    voice: 'Stemme',
    noVoice: 'Enheden har ingen dansk stemme. Ordene står på skærmen, så du kan læse dem højt.',
    sounds: 'Lyde',
    openAll: 'Åbn alle baner',
    nap: 'Pip bliver søvnig',
    napAfter: (minutes) => `Efter ${minutes} minutter`,
    napOff: 'Aldrig',
    forget: 'Begynd forfra',
    forgetSure: 'Glem alle baner?',
    keep: 'Behold',
    close: 'Luk',
    about:
      'Man kan ikke tabe, og der er intet ur. Når noget er svært, bliver næste runde lettere. Alt bliver på denne enhed.',
    sleeping: 'Pip sover. Nu skal vi lave noget andet.',
    wake: 'Væk Pip',
  },
  lands: {
    meadow: { name: 'Engen', trains: 'Ord og lytning' },
    beach: { name: 'Stranden', trains: 'Former' },
    orchard: { name: 'Æblehaven', trains: 'At tælle' },
    balloons: { name: 'Ballonerne', trains: 'Farver' },
    wood: { name: 'Skoven', trains: 'Stor og lille' },
    night: { name: 'Natten', trains: 'Hukommelse' },
    river: { name: 'Åen', trains: 'Mønstre' },
    workshop: { name: 'Værkstedet', trains: 'Puslespil' },
    band: { name: 'Orkestret', trains: 'Lyde og rim' },
    snow: { name: 'Sneen', trains: 'Streger og de første tegn' },
    home: { name: 'Hjemmet', trains: 'At sortere og høre sammen' },
    party: { name: 'Festen', trains: 'Det hele på en gang' },
  },
};
