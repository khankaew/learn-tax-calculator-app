// Progressive tax brackets: [upper limit, rate]
const BRACKETS = [
  [10000, 0],
  [30000, 0.1],
  [70000, 0.2],
  [Infinity, 0.3],
];

function calculateTax(income) {
  income = Number(income);
  if (!Number.isFinite(income) || income < 0) {
    throw new Error('Income must be a non-negative number');
  }
  let tax = 0;
  let lower = 0;
  for (const [upper, rate] of BRACKETS) {
    if (income > lower) {
      tax += (Math.min(income, upper) - lower) * rate;
    }
    lower = upper;
  }
  return Math.round(tax * 100) / 100;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateTax, BRACKETS };
}
