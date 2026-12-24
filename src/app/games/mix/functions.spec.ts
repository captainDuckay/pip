import { mixed } from './functions';

describe('mixed', () => {
  it('does not mind which paint comes first', () => {
    expect(mixed('yellow', 'blue')).toBe('green');
    expect(mixed('blue', 'yellow')).toBe('green');
  });

  it('says so when it has no name for the colour', () => {
    expect(mixed('yellow', 'white')).toBeNull();
    expect(mixed('red', 'red')).toBeNull();
  });
});
