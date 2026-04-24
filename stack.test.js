const { Stack } = require('./stack');

test('new stack is empty', () => {
    // Arrange & Act
    const stack = new Stack();
    // Assert
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size()).toBe(0);
});

test('push one item', () => {
    // Arrange
    const item = 'A';
    const stack = new Stack();
    // Act
    stack.push(item);
    // Assert
    expect(stack.isEmpty()).toBe(false);
    expect(stack.size()).toBe(1);
});

test('push multiple items', () => {
    const stack = new Stack();
    stack.push('A');
    stack.push('B');
    stack.push('C');
    expect(stack.size()).toBe(3);
});

test('pop returns last item (LIFO)', () => {
    const stack = new Stack();
    stack.push('A');
    stack.push('B');
    const result = stack.pop();
    expect(result).toBe('B');
    expect(stack.size()).toBe(1);
});

test('pop on empty stack throws error', () => {
    const stack = new Stack();
    expect(() => stack.pop()).toThrow();
});

test('peek returns top without removing', () => {
    const stack = new Stack();
    stack.push('A');
    stack.push('B');
    const result = stack.peek();
    expect(result).toBe('B');
    expect(stack.size()).toBe(2);
});

test('peek on empty stack throws error', () => {
    const stack = new Stack();
    expect(() => stack.peek()).toThrow();
});

test('push-pop-push sequence', () => {
    const stack = new Stack();
    stack.push('A');
    stack.push('B');
    stack.pop();
    stack.push('C');
    expect(stack.peek()).toBe('C');
    expect(stack.size()).toBe(2);
});