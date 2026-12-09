const {
    add,
    subtract,
    multiply,
    divide,
    isPositive,
    isEven,
    getDiscount
} = require('../calculator');

test('Liitmine: 2 + 3 = 5', () => {
    expect(add(2, 3)).toBe(5);
});

test('Liitmine nulliga: 5 + 0 = 5', () => {
    expect(add(5, 0)).toBe(5);
});

test('Lahutamine: 5 - 2 = 3', () => {
    expect(subtract(5, 2)).toBe(3);
});

test('Lahutamine: 3 - 5 = -2', () => {
    expect(subtract(3, 5)).toBe(-2);
});

test('Korrutamine: 4 * 3 = 12', () => {
    expect(multiply(4, 3)).toBe(12);
});

test('Korrutamine negatiivse arvuga: -2 * 3 = -6', () => {
    expect(multiply(-2, 3)).toBe(-6);
});

test('Jagamine: 10 / 2 = 5', () => {
    expect(divide(10, 2)).toBe(5);
});

test('Jagamine: 9 / 3 = 3', () => {
    expect(divide(9, 3)).toBe(3);
});

test('Positiivne arv: 5 on positiivne', () => {
    expect(isPositive(5)).toBe(true);
});

test('Negatiivne arv: -4 ei ole positiivne', () => {
    expect(isPositive(-4)).toBe(false);
});

test('Paarisarv: 4 on paarisarv', () => {
    expect(isEven(4)).toBe(true);
});

test('Paaritu arv: 5 ei ole paarisarv', () => {
    expect(isEven(5)).toBe(false);
});

test('Allahindlus: 100 eurot pärast 10% soodustust on 90', () => {
    expect(getDiscount(100)).toBe(90);
});
