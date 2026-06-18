const {
    add,
    subtract,
    multiply,
    divide,
    square
} = require("../src/calculator");

test("adds 2 + 3 to equal 5", () => {
    expect(add(2, 3)).toBe(5);
});

test("subtracts 5 - 3 to equal 2", () => {
    expect(subtract(5, 3)).toBe(2);
});

test("multiplies 4 × 5 to equal 20", () => {
    expect(multiply(4, 5)).toBe(20);
});

test("divides 20 ÷ 4 to equal 5", () => {
    expect(divide(20, 4)).toBe(5);
});

test("dividing by zero returns Infinity", () => {
    expect(divide(10, 0)).toBe(Infinity);
});

test("square of 5 should be 25", () => {
    expect(square(5)).toBe(25);
});