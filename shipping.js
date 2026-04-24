// shipping.js

function calculateShipping(weight, distance) {
    if (weight <= 0 || distance <= 0) {
        throw new RangeError('Weight and distance must be positive');
    }

    // Free shipping condition
    if (weight < 0.5 && distance < 10) {
        return 0;
    }

    const base = 50;
    const weightCharge = weight * 10;

    let distanceCharge;
    if (distance <= 100) {
        distanceCharge = distance * 5;
    } else if (distance <= 500) {
        distanceCharge = 100 * 5 + (distance - 100) * 3;
    } else {
        distanceCharge = 100 * 5 + 400 * 3 + (distance - 500) * 1;
    }

    return base + weightCharge + distanceCharge;
}

module.exports = { calculateShipping };