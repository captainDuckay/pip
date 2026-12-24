import { pictureCard } from '../cards/functions';
import { WORDS, preferredLanguage, questionOf } from './functions';

const { en, da } = WORDS;

describe('preferredLanguage', () => {
  it('takes the first language Pip speaks', () => {
    expect(preferredLanguage(['da-DK', 'en'])).toBe('da');
    expect(preferredLanguage(['fr-FR', 'da', 'en-GB'])).toBe('da');
  });

  it('falls back to English', () => {
    expect(preferredLanguage([])).toBe('en');
    expect(preferredLanguage(['toString'])).toBe('en');
  });
});

describe('questions', () => {
  it('bends Danish words to their gender', () => {
    const red = { colour: 'red' } as const;
    expect(da.name(pictureCard('car', red))).toBe('den røde bil');
    expect(da.name(pictureCard('house', red))).toBe('det røde hus');
    expect(da.painted('leaf', 'green')).toBe('Et grønt blad!');
    expect(questionOf({ ask: 'paint', picture: 'frog', colour: 'green' }, da)).toBe(
      'Mal frøen grøn.',
    );
  });

  it('minds the English article', () => {
    expect(en.painted('fish', 'orange')).toBe('An orange fish!');
    expect(en.painted('frog', 'green')).toBe('A green frog!');
  });

  it('counts one and many', () => {
    const feed = { ask: 'feed', friend: 'bear', food: 'apple' } as const;
    expect(questionOf({ ...feed, count: 1 }, en)).toBe('The bear is hungry. Give it an apple.');
    expect(questionOf({ ...feed, count: 3 }, en)).toBe('The bear is hungry. Give it three apples.');
    expect(questionOf({ ...feed, count: 1 }, da)).toBe('Bjørnen er sulten. Giv den et æble.');
  });

  it('names a sign to write', () => {
    expect(questionOf({ ask: 'write', sign: '3' }, en)).toBe('Follow the line. This is three.');
    expect(questionOf({ ask: 'write', sign: 'A' }, da)).toBe('Følg stregen. Det er bogstavet A.');
  });

  it.each(Object.values(WORDS))(
    'knows the call of everyone who is asked for in $locale',
    (words) => {
      for (const friend of ['cow', 'cat', 'mouse', 'lion', 'bee'] as const) {
        expect(questionOf({ ask: 'says', friend }, words)).not.toContain('undefined');
      }
    },
  );
});
