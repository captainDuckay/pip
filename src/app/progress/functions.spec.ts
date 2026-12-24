import { landNamed } from '../lands/functions';
import {
  countDone,
  freshKeepsake,
  friendsIn,
  isDone,
  isOpen,
  readKeepsake,
  upNext,
  withDone,
} from './functions';

const fresh = freshKeepsake('en');

describe('readKeepsake', () => {
  it('reads back what was kept', () => {
    const kept = withDone({ ...fresh, language: 'da', nap: 20, voice: false }, 'beach', 3);
    expect(readKeepsake(JSON.stringify(kept), 'en')).toEqual(kept);
  });

  it.each([null, '', 'null', '{', '7', '[]', '"x"'])('starts afresh from %s', (stored) => {
    expect(readKeepsake(stored, 'da')).toEqual(freshKeepsake('da'));
  });

  it('drops only what makes no sense', () => {
    const stored = JSON.stringify({
      language: 'toString',
      voice: 'yes',
      sounds: false,
      nap: 7,
      done: { meadow: [0, 0, 1, 12, -1, 'x'], atlantis: [1], beach: 4 },
    });
    expect(readKeepsake(stored, 'en')).toEqual({
      ...fresh,
      sounds: false,
      done: { meadow: [0, 1] },
    });
  });
});

describe('levels', () => {
  it('opens one after the other', () => {
    const started = withDone(fresh, 'meadow', 0);
    expect([0, 1, 2].map((level) => isOpen(started, 'meadow', level))).toEqual([true, true, false]);
    expect(isOpen(started, 'beach', 0)).toBe(true);
    expect(isOpen(started, 'beach', 1)).toBe(false);
    expect(upNext(started, 'meadow')).toBe(1);
  });

  it('opens them all for a grown-up', () => {
    expect(isOpen({ ...fresh, openAll: true }, 'party', 11)).toBe(true);
  });

  it('counts a level once', () => {
    const twice = withDone(withDone(fresh, 'meadow', 0), 'meadow', 0);
    expect(countDone(twice)).toBe(1);
    expect(isDone(twice, 'meadow', 0)).toBe(true);
  });

  it('lets a friend move in when its level is done', () => {
    const meadow = landNamed('meadow');
    expect(friendsIn(withDone(fresh, 'meadow', 4), meadow)).toEqual([]);
    expect(friendsIn(withDone(fresh, 'meadow', 5), meadow)).toEqual(['sheep']);
    expect(friendsIn(withDone(fresh, 'meadow', 11), meadow)).toEqual(['horse']);
  });
});
