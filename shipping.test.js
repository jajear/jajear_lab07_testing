// shipping.test.js

const { calculateShipping } = require('./shipping');

test('basic shipping: weight=1, distance=50', () => {
    // Arrange
    const weight = 1;
    const distance = 50;
    // Act
    const result = calculateShipping(weight, distance);
    // Assert: base(50) + weight(1*10) + distance(50*5) = 310
    expect(result).toBe(310);
});

test('heavy item: weight=10, distance=100', () => {
    // Arrange
    const weight = 10;
    const distance = 100;
    // Act
    const result = calculateShipping(weight, distance);
    // Assert: base(50) + weight(10*10) + distance(100*5) = 650
    expect(result).toBe(650);
});

test('distance 100 boundary: distance=100 (tier 1 max)', () => {
    const result = calculateShipping(1, 100);
    // base(50) + weight(1*10) + distance(100*5)
    expect(result).toBe(560);
});

test('distance 101: distance=101 (tier 2 starts)', () => {
    const result = calculateShipping(1, 101);
    // 100*5 + 1*3 = 503 → total = 563
    expect(result).toBe(563);
});

test('distance 500 boundary: distance=500 (tier 2 max)', () => {
    const result = calculateShipping(1, 500);
    // 100*5 + 400*3 = 1700 → total = 1760
    expect(result).toBe(1760);
});

test('distance 501: distance=501 (tier 3 starts)', () => {
    const result = calculateShipping(1, 501);
    // 100*5 + 400*3 + 1*1 = 1701 → total = 1761
    expect(result).toBe(1761);
});

test('free shipping: weight=0.3, distance=5', () => {
    const result = calculateShipping(0.3, 5);
    expect(result).toBe(0);
});

test('not free shipping: weight=1, distance=5', () => {
    const result = calculateShipping(1, 5);
    // 50 + 10 + 25 = 85
    expect(result).toBe(85);
});

test('zero weight raises', () => {
    expect(() => calculateShipping(0, 10)).toThrow(RangeError);
});

test('negative distance raises', () => {
    expect(() => calculateShipping(1, -1)).toThrow(RangeError);
});