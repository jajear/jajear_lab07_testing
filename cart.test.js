const { Cart } = require('./cart');

// --- Basic operations ---
test('new cart has subtotal 0', () => {
    const cart = new Cart();
    expect(cart.getSubtotal()).toBe(0);
});

test('add one item', () => {
    const cart = new Cart();
    cart.addItem('laptop', 30000);
    expect(cart.getSubtotal()).toBe(30000);
});

test('add multiple items', () => {
    const cart = new Cart();
    cart.addItem('laptop', 30000);
    cart.addItem('mouse', 500, 2);
    expect(cart.getSubtotal()).toBe(31000);
});

test('remove item', () => {
    const cart = new Cart();
    cart.addItem('laptop', 30000);
    cart.addItem('mouse', 500);
    cart.removeItem('mouse');
    expect(cart.getSubtotal()).toBe(30000);
});

test('remove nonexistent item throws error', () => {
    const cart = new Cart();
    expect(() => cart.removeItem('laptop')).toThrow();
});

// --- Validation ---
test('negative price throws error', () => {
    const cart = new Cart();
    expect(() => cart.addItem('item', -100)).toThrow();
});

test('zero quantity throws error', () => {
    const cart = new Cart();
    expect(() => cart.addItem('item', 100, 0)).toThrow();
});

// --- Discounts ---
test('STUDENT10 gives 10% discount', () => {
    const cart = new Cart();
    cart.addItem('book', 1000);
    cart.applyDiscount('STUDENT10');
    expect(cart.getTotal()).toBe(950); // 1000*0.9 + 50 shipping
});

test('SALE20 gives 20% discount', () => {
    const cart = new Cart();
    cart.addItem('book', 1000);
    cart.applyDiscount('SALE20');
    expect(cart.getTotal()).toBe(850); // 1000*0.8 + 50 shipping
});

test('FREESHIP removes shipping cost', () => {
    const cart = new Cart();
    cart.addItem('book', 1000);
    cart.applyDiscount('FREESHIP');
    expect(cart.getTotal()).toBe(1000); // 1000 + 0 shipping
});

test('invalid discount code throws error', () => {
    const cart = new Cart();
    cart.addItem('book', 1000);
    expect(() => cart.applyDiscount('FAKE50')).toThrow('Invalid discount code');
});

// --- Total with shipping ---
test('total includes 50 THB shipping', () => {
    const cart = new Cart();
    cart.addItem('sticker', 20);
    expect(cart.getTotal()).toBe(70); // 20 + 50 shipping
});

test('total is never negative', () => {
    const cart = new Cart();
    cart.addItem('sample', 10);
    cart.applyDiscount('SALE20');
    const total = cart.getTotal();
    expect(total).toBeGreaterThanOrEqual(0);
});