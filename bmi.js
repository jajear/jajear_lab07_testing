function categorizeBmi(weight, height) {
    if (weight <= 0 || height <= 0) {
        throw new RangeError('Weight and height must be positive');
    }

    const bmi = weight / (height ** 2);

    if (bmi < 18.5) return 'underweight';
    if (bmi < 25) return 'normal';
    if (bmi < 30) return 'overweight';
    return 'obese';
}

module.exports = { categorizeBmi };