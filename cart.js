class Cart {
    constructor() {
        this._items = [];
        this._discount = null;
    }
    addItem(name, price, quantity = 1) {
        if (price < 0) {
            throw new Error('Price cannot be negative');
        }
        if (quantity <= 0) {
            throw new Error('Quantity must be positive');
        }
        this._items.push({ name, price, quantity });
    }
    getSubtotal() {
        return this._items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    removeItem(name) {
        const index = this._items.findIndex(item => item.name === name);
        if (index === -1) {
            throw new Error('Item not found');
        }
        this._items.splice(index, 1);
    }
    applyDiscount(code) {
        if (code === 'STUDENT10') {
            this._discount = 0.1;
        } else if (code === 'SALE20') {
            this._discount = 0.2;
        } else if (code === 'FREESHIP') {
            this._discount = 'FREESHIP';
        } else {
            throw new Error('Invalid discount code');
        }
    }
    getTotal() {
        let total = this.getSubtotal();
        if (this._discount === 0.1) {
            total *= 0.9; // Apply 10% discount
        } else if (this._discount === 0.2) {
            total *= 0.8; // Apply 20% discount
        } else if (this._discount === 'FREESHIP') {
            total -= 50; // Remove shipping cost
        }
        return Math.max(0, total + 50); // Ensure non-negative total with shipping
    }
}

module.exports = { Cart };
