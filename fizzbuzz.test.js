const { fizzbuzz } = require('./fizzbuzz');

test('regular numbers return string of number', () => {
    expect(fizzbuzz(1)).toBe('1');
    expect(fizzbuzz(2)).toBe('2');
    expect(fizzbuzz(4)).toBe('4');
});

test('multiples of 3 return Fizz', () => {
    expect(fizzbuzz(3)).toBe('Fizz');
    expect(fizzbuzz(6)).toBe('Fizz');
    expect(fizzbuzz(9)).toBe('Fizz');
});

test('multiples of 5 return Buzz', () => {
    expect(fizzbuzz(5)).toBe('Buzz');
    expect(fizzbuzz(10)).toBe('Buzz');
    expect(fizzbuzz(20)).toBe('Buzz');
});

test('multiples of both 3 and 5 return FizzBuzz', () => {
    expect(fizzbuzz(15)).toBe('FizzBuzz');
    expect(fizzbuzz(30)).toBe('FizzBuzz');
    expect(fizzbuzz(45)).toBe('FizzBuzz');
});

test('zero is divisible by both, returns FizzBuzz', () => {
    expect(fizzbuzz(0)).toBe('FizzBuzz');
});