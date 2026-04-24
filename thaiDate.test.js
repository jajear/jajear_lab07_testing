// thaiDate.test.js

const { formatThaiDate } = require('./thaiDate');

test('normal date 2026-02-17', () => {
    expect(formatThaiDate('2026-02-17')).toBe('17 กุมภาพันธ์ พ.ศ. 2569');
});

test('january first', () => {
    expect(formatThaiDate('2026-01-01')).toBe('1 มกราคม พ.ศ. 2569');
});

test('december', () => {
    expect(formatThaiDate('2026-12-31')).toBe('31 ธันวาคม พ.ศ. 2569');
});

test('invalid format should throw', () => {
    expect(() => formatThaiDate('17/02/2026')).toThrow();
});

test('invalid month should throw', () => {
    expect(() => formatThaiDate('2026-13-01')).toThrow('Invalid month');
});

test('invalid day should throw', () => {
    expect(() => formatThaiDate('2026-02-32')).toThrow('Invalid day');
});

test('non-string input should throw', () => {
    expect(() => formatThaiDate(20260217)).toThrow('Invalid date format');
});
