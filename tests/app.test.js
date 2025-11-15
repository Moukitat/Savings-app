import { calculateInterest } from "../app.js";

test("calculates weekly interest correctly", () => {
    const amount = 10000;
    const rate = 0.05; // 5%
    const result = calculateInterest(amount, rate);
    
    expect(result).toBe(500);
});
