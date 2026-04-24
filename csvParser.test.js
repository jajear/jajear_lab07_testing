const { parseCsvLine } = require('./csvParser');

test('simple csv: a,b,c', () => {
    const result = parseCsvLine('a,b,c');
    expect(result).toEqual(['a', 'b', 'c']);
});

test('with spaces: a , b , c ', () => {
    const result = parseCsvLine('a, b , c ');
    expect(result).toEqual(['a', 'b', 'c']);
});

test('quoted field: "hello, world",b', () => {
    const result = parseCsvLine('"hello, world",b');
    expect(result).toEqual(['hello, world', 'b']);
});

test('empty string: ""', () => {
    const result = parseCsvLine('');
    expect(result).toEqual([]);
});

test('single value: "hello"', () => {
    const result = parseCsvLine('"hello"');
    expect(result).toEqual(["hello"]);
});

test('null raises error: null', () => {
    expect(() => parseCsvLine(null)).toThrow('Input must be a string');
});

test('number input raises:123', () => {
    expect(() => parseCsvLine(123)).toThrow('Input must be a string');
});

test('custom delimiter: "a;b;c" with delimiter ";"', () => {
    const result = parseCsvLine('a;b;c', ';');
    expect(result).toEqual(['a', 'b', 'c']);
});
