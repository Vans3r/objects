import orderByProps from '../src/orderByProps';

describe('orderByProps', () => {
  test('should sort properties according to the order array and alphabetically for the rest', () => {
    const obj = {
      name: 'мечник',
      health: 10,
      level: 2,
      attack: 80,
      defence: 40,
    };
    const order = ['name', 'level'];

    const expected = [
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ];

    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('should handle empty order array', () => {
    const obj = { a: 1, b: 2, c: 3 };
    const order = [];

    const expected = [
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
      { key: 'c', value: 3 },
    ];

    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('should handle order array with non‑existent keys', () => {
    const obj = { x: 10, y: 20 };
    const order = ['z', 'x'];

    const expected = [
      { key: 'x', value: 10 },
      { key: 'y', value: 20 },
    ];

    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('should return empty array for empty object', () => {
    expect(orderByProps({}, ['a', 'b'])).toEqual([]);
  });
});