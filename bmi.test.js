const { categorizeBmi } = require('./bmi');

test('normal BMI', () => {
    const result = categorizeBmi(70, 1.75); // BMI ≈ 22.9
    expect(result).toBe('normal');
});

test('underweight BMI', () => {
    // BMI < 18.5 — เขียน test ที่นี่
    const result = categorizeBmi(50, 1.75); // BMI ≈ 16.3
    expect(result).toBe('underweight');
});

test('overweight BMI', () => {
    // 25 <= BMI < 30 — เขียน test ที่นี่
    const result = categorizeBmi(85, 1.75); // BMI ≈ 27.8
    expect(result).toBe('overweight');
});

test('obese BMI', () => {
    // BMI >= 30 — เขียน test ที่นี่
    const result = categorizeBmi(95, 1.75); // BMI ≈ 30.6
    expect(result).toBe('obese');
});

test('invalid weight throws error', () => {
    // weight <= 0 — เขียน test ที่นี่
    expect(() => categorizeBmi(0, 1.75)).toThrow(RangeError);
    expect(() => categorizeBmi(-10, 1.75)).toThrow(RangeError);
});

test('invalid height throws error', () => {
    // height <= 0 — เขียน test ที่นี่
    expect(() => categorizeBmi(70, 0)).toThrow(RangeError);
    expect(() => categorizeBmi(70, -1.75)).toThrow(RangeError);
});