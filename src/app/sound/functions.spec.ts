import { bestVoice, readingTime } from './functions';

const voice = (name: string, lang: string, more = {}) => ({
  name,
  lang,
  localService: true,
  default: false,
  ...more,
});

describe('bestVoice', () => {
  it('speaks the language, however its tag is written', () => {
    const voices = [voice('Samantha', 'en-US'), voice('Sara', 'da_DK')];
    expect(bestVoice(voices, 'da')?.name).toBe('Sara');
    expect(bestVoice(voices, 'fr')).toBeUndefined();
  });

  it('passes over joke voices', () => {
    const voices = [voice('Albert', 'en-US'), voice('Samantha', 'en-US')];
    expect(bestVoice(voices, 'en')?.name).toBe('Samantha');
  });

  it('prefers a voice on the device, and among those the best one', () => {
    const voices = [
      voice('Google US English', 'en-US', { localService: false, default: true }),
      voice('Samantha', 'en-US'),
      voice('Ava (Premium)', 'en-US'),
    ];
    expect(bestVoice(voices, 'en')?.name).toBe('Ava (Premium)');
  });
});

describe('readingTime', () => {
  it('grows with the line, up to a limit', () => {
    expect(readingTime('Yes!')).toBeLessThan(readingTime('Where is the cat?'));
    expect(readingTime('x'.repeat(1000))).toBeLessThan(3000);
  });
});
