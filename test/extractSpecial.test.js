import extractSpecial from '../src/extractSpecial.js';

describe('extractSpecial', () => {
  test('should extract special attacks with default description when missing', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон',
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...',
        },
      ],
    };

    const expected = [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно',
      },
    ];

    expect(extractSpecial(character)).toEqual(expected);
  });

  test('should return empty array if special property is missing', () => {
    const character = { name: 'Воин' };

    expect(extractSpecial(character)).toEqual([]);
  });

  test('should return empty array if special is not an array', () => {
    const character = { special: 'not an array' };

    expect(extractSpecial(character)).toEqual([]);
  });

  test('should handle empty special array', () => {
    const character = { special: [] };

    expect(extractSpecial(character)).toEqual([]);
  });
});