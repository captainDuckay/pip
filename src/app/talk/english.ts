import { PictureName } from '../art/types';
import { Card, ColourName } from '../cards/types';
import { Contrast } from '../rounds/types';
import { Noun, TraitQuestions, Words } from './models';

const withArticle = (words: string): string => `${/^[aeiou]/.test(words) ? 'an' : 'a'} ${words}`;

const noun = (bare: string, many = `${bare}s`): Noun => ({
  one: withArticle(bare),
  the: `the ${bare}`,
  many,
  bare,
});

const nouns: Readonly<Record<PictureName, Noun>> = {
  chick: noun('chick'),
  cat: noun('cat'),
  dog: noun('dog'),
  rabbit: noun('rabbit'),
  cow: noun('cow'),
  pig: noun('pig'),
  sheep: noun('sheep', 'sheep'),
  horse: noun('horse'),
  duck: noun('duck'),
  hen: noun('hen'),
  mouse: noun('mouse', 'mice'),
  frog: noun('frog'),
  fish: noun('fish', 'fish'),
  bear: noun('bear'),
  owl: noun('owl'),
  hedgehog: noun('hedgehog'),
  fox: noun('fox', 'foxes'),
  lion: noun('lion'),
  elephant: noun('elephant'),
  giraffe: noun('giraffe'),
  monkey: noun('monkey'),
  penguin: noun('penguin'),
  whale: noun('whale'),
  turtle: noun('turtle'),
  bee: noun('bee'),
  butterfly: noun('butterfly', 'butterflies'),
  snail: noun('snail'),
  crab: noun('crab'),
  apple: noun('apple'),
  banana: noun('banana'),
  strawberry: noun('strawberry', 'strawberries'),
  pear: noun('pear'),
  carrot: noun('carrot'),
  cake: noun('cake'),
  icecream: noun('ice cream'),
  cheese: { ...noun('cheese'), one: 'a piece of cheese', many: 'pieces of cheese' },
  car: noun('car'),
  bus: noun('bus', 'buses'),
  train: noun('train'),
  boat: noun('boat'),
  plane: noun('plane'),
  rocket: noun('rocket'),
  ball: noun('ball'),
  balloon: noun('balloon'),
  drum: noun('drum'),
  bell: noun('bell'),
  hat: noun('hat'),
  shoe: noun('shoe'),
  sock: noun('sock'),
  shirt: noun('shirt'),
  cup: noun('cup'),
  umbrella: noun('umbrella'),
  key: noun('key'),
  bed: noun('bed'),
  sun: noun('sun'),
  cloud: noun('cloud'),
  tree: noun('tree'),
  fir: noun('fir tree'),
  flower: noun('flower'),
  mushroom: noun('mushroom'),
  leaf: noun('leaf', 'leaves'),
  cactus: noun('cactus', 'cactuses'),
  shell: noun('shell'),
  snowflake: noun('snowflake'),
  snowman: noun('snowman', 'snowmen'),
  house: noun('house'),
  barn: noun('barn'),
  basket: noun('basket'),
  garage: noun('garage'),
  cupboard: noun('cupboard'),
  circle: noun('circle'),
  square: noun('square'),
  triangle: noun('triangle'),
  star: noun('star'),
  heart: noun('heart'),
  diamond: noun('diamond'),
  moon: noun('moon'),
  cross: noun('cross', 'crosses'),
  egg: noun('egg'),
  rectangle: noun('rectangle'),
};

const numbers = [
  'none',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
];

const calls: Words['calls'] = {
  cow: 'moo',
  cat: 'meow',
  dog: 'woof, woof',
  pig: 'oink, oink',
  sheep: 'baa',
  duck: 'quack, quack',
  hen: 'cluck, cluck',
  horse: 'neigh',
  mouse: 'squeak, squeak',
  frog: 'ribbit',
  owl: 'hoo, hoo',
  lion: 'roar',
  bee: 'buzz',
  chick: 'peep, peep',
};

const traits: TraitQuestions = {
  fly: 'What can fly?',
  swim: 'Who can swim?',
  eat: 'What can you eat?',
  wear: 'What can you wear?',
  ride: 'What can you ride in?',
  sky: 'What is up in the sky?',
  cold: 'What is cold?',
  sound: 'What makes a sound?',
};

const contrasts: Readonly<Record<Contrast, string>> = {
  biggest: 'Find the biggest one.',
  smallest: 'Find the smallest one.',
  middle: 'Find the middle one. Not the biggest, not the smallest.',
  tallest: 'Find the tallest tower.',
  lowest: 'Find the shortest tower.',
  longest: 'Find the longest train.',
  shortest: 'Find the shortest train.',
};

const sizes = { 1: 'small ', 2: 'middle ', 3: 'big ' } as const;

const colour = (name: ColourName): string => name;

function name(card: Card): string {
  switch (card.kind) {
    case 'picture': {
      const paint = card.colour ? `${card.colour} ` : '';
      const size = card.size ? sizes[card.size] : '';
      const turned = card.upsideDown ? 'upside-down ' : '';
      return `the ${size}${turned}${paint}${nouns[card.picture].bare}`;
    }
    case 'dots':
    case 'digit':
      return numbers[card.count];
    case 'group':
      return card.count === 1
        ? nouns[card.picture].one
        : `${numbers[card.count]} ${nouns[card.picture].many}`;
    case 'tower':
      return card.blocks === 1 ? 'one block' : `a tower of ${numbers[card.blocks]} blocks`;
    case 'train':
      return card.wagons === 1
        ? 'a train with one wagon'
        : `a train with ${numbers[card.wagons]} wagons`;
    case 'part':
      return `a piece of ${nouns[card.picture].the}`;
  }
}

const capital = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

const amount = (picture: PictureName, count: number): string =>
  count === 1 ? nouns[picture].one : `${numbers[count]} ${nouns[picture].many}`;

export const ENGLISH: Words = {
  locale: 'en',
  nouns,
  numbers,
  calls,
  rhymes: [
    ['cat', 'hat'],
    ['mouse', 'house'],
    ['star', 'car'],
    ['bee', 'tree'],
    ['bear', 'pear'],
    ['whale', 'snail'],
    ['bell', 'shell'],
    ['frog', 'dog'],
    ['bee', 'key'],
    ['key', 'tree'],
  ],
  questions: {
    find: ({ card }) => `Where is ${name(card)}?`,
    findBoth: ({ cards: [one, other] }) => `Find ${name(one)} and ${name(other)}.`,
    findAll: ({ picture, colour: paint }) => `Find all the ${paint} ${nouns[picture].many}.`,
    trait: ({ trait }) => traits[trait],
    says: ({ friend }) => `Who says ${calls[friend]}?`,
    contrast: ({ contrast }) => contrasts[contrast],
    howMany: ({ picture }) => `How many ${nouns[picture].many} are there?`,
    most: ({ picture }) => `Where are the most ${nouns[picture].many}?`,
    fewest: ({ picture }) => `Where are the fewest ${nouns[picture].many}?`,
    number: ({ count }) => `Where is the number ${numbers[count]}?`,
    next: () => 'What comes next?',
    missing: () => 'What is missing?',
    odd: () => 'Which one does not belong?',
    pairs: () => 'Find two that are the same.',
    echo: () => 'Listen to the band.',
    gone: ({ friends }) =>
      friends ? 'Someone is gone. Who was it?' : 'Something is gone. What was it?',
    goesWith: ({ picture }) => `What goes with ${nouns[picture].the}?`,
    rhymes: ({ picture }) => `What rhymes with ${nouns[picture].bare}?`,
    shapes: () => 'Put the shapes where they fit.',
    shadows: () => 'Match the shadows.',
    hats: () => 'Give everyone a hat that fits.',
    order: () => 'Build the stairs, from low to tall.',
    sort: () => 'Tidy up. Put everything where it belongs.',
    puzzle: ({ picture }) => `Make the picture of ${nouns[picture].the}.`,
    feed: ({ friend, food, count }) =>
      `${capital(nouns[friend].the)} is hungry. Give it ${amount(food, count)}.`,
    hide: ({ friend }) => `Where is ${nouns[friend].the}?`,
    paint: ({ picture, colour: paint }) => `Paint ${nouns[picture].the} ${paint}.`,
    walk: () => 'Help me home. Follow the path with your finger.',
    write: ({ sign }) =>
      `Follow the line. This is ${/\d/.test(sign) ? numbers[+sign] : `the letter ${sign}`}.`,
    draw: ({ figure }) => `Follow the line. This is ${nouns[figure].one}.`,
  },
  name,
  colour,
  praise: ['Yes!', 'Well done!', 'You did it!', 'Lovely!', 'Hooray!'],
  thatIs: (card) => `That is ${name(card)}.`,
  yes: (card) => `Yes! ${capital(name(card))}!`,
  hello: 'Hello! I am Pip. Come and play!',
  tapTheEgg: 'Knock, knock. Tap the egg!',
  chooseALand: 'Where shall we go?',
  chooseALevel: 'Pick an egg.',
  look: 'Look closely.',
  yourTurn: 'Now you!',
  tryAgain: 'Listen again.',
  notHere: 'Not here!',
  wellDone: 'You did it! Tap the egg!',
  hiding: (friend) => `Look! ${capital(nouns[friend].the)} is hiding.`,
  foundYou: (friend) => `There is ${nouns[friend].the}!`,
  isGone: (picture) => `${capital(nouns[picture].the)} was gone!`,
  enough: (count) => `That is ${numbers[count]}. That is enough!`,
  stillHungry: (friend) => `${capital(nouns[friend].the)} wants more.`,
  thankYou: (friend) => `Yum! ${capital(nouns[friend].the)} says thank you.`,
  mixed: (one, other, made) => `${capital(one)} and ${other} make ${made}!`,
  painted: (picture, paint) => `${capital(withArticle(`${paint} ${nouns[picture].bare}`))}!`,
  movedIn: (friend) => `Look! ${capital(nouns[friend].one)}! It wants to live here.`,
  grew: (picture) => `Look! ${capital(nouns[picture].one)}!`,
  labels: {
    home: 'Home',
    back: 'Back',
    again: 'Say it again',
    next: 'Next',
    done: 'Done',
    egg: 'Egg',
    bucket: 'Bucket',
    hiddenCard: 'Hidden card',
    step: 'Take a step',
    gap: 'Empty place',
    place: (card) => `Place for ${name(card)}`,
    pot: (paint) => `${capital(paint)} paint`,
    level: (number) => `Level ${number}`,
    levelDone: (number) => `Level ${number}, done`,
    levelLocked: (number) => `Level ${number}, not open yet`,
    progress: (done, total) => `${done} of ${total} done`,
    grownUps: 'Grown-ups',
    hold: 'Hold for grown-ups',
    language: 'Language',
    voice: 'Voice',
    noVoice:
      'This device has no English voice. The words are on the screen, so you can read them aloud.',
    sounds: 'Sounds',
    openAll: 'Open every level',
    nap: 'Pip gets sleepy',
    napAfter: (minutes) => `After ${minutes} minutes`,
    napOff: 'Never',
    forget: 'Start over',
    forgetSure: 'Forget every level?',
    keep: 'Keep',
    close: 'Close',
    about:
      'Nothing here can be lost, and there is no clock. When something is hard, the next round gets easier. Everything stays on this device.',
    sleeping: 'Pip is asleep. Time for something else.',
    wake: 'Wake Pip',
  },
  lands: {
    meadow: { name: 'Meadow', trains: 'Words and listening' },
    beach: { name: 'Beach', trains: 'Shapes' },
    orchard: { name: 'Orchard', trains: 'Counting' },
    balloons: { name: 'Balloons', trains: 'Colours' },
    wood: { name: 'Wood', trains: 'Big and small' },
    night: { name: 'Night', trains: 'Memory' },
    river: { name: 'River', trains: 'Patterns' },
    workshop: { name: 'Workshop', trains: 'Puzzles' },
    band: { name: 'Band', trains: 'Sounds and rhymes' },
    snow: { name: 'Snow', trains: 'Lines and first writing' },
    home: { name: 'Home', trains: 'Sorting and what belongs' },
    party: { name: 'Party', trains: 'Everything together' },
  },
};
