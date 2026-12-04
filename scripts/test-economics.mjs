#!/usr/bin/env node

import { calculateEconomics, DEFAULT_PARAMS, EXPECTED_DEFAULTS } from '../src/economicsCalc.js';

const TOLERANCE = 0.02;

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function assertClose(actual, expected, name) {
  const diff = Math.abs(actual - expected);
  assert(
    diff <= TOLERANCE,
    `${name}: expected ${expected.toFixed(2)}, got ${actual.toFixed(2)} (diff: ${diff.toFixed(3)})`
  );
}

console.log('Testing economics calculator...\n');

// Test 1: Default parameters
console.log('Test 1: Default parameters');
const defaults = calculateEconomics(DEFAULT_PARAMS);

assertClose(defaults.h2Rev, EXPECTED_DEFAULTS.h2Rev, 'H2 revenue');
assertClose(defaults.coRev, EXPECTED_DEFAULTS.coRev, 'CO revenue');
assertClose(defaults.feedRev, EXPECTED_DEFAULTS.feedRev, 'Feedstock revenue');
assertClose(defaults.carbonRev, EXPECTED_DEFAULTS.carbonRev, 'Carbon credit revenue');
assertClose(defaults.totalIncome, EXPECTED_DEFAULTS.totalIncome, 'Total income');
assertClose(defaults.elecCost, EXPECTED_DEFAULTS.elecCost, 'Electricity cost');
assertClose(defaults.otherOpex, EXPECTED_DEFAULTS.otherOpex, 'Other operating costs');
assertClose(defaults.ebitda, EXPECTED_DEFAULTS.ebitda, 'EBITDA');
assertClose(defaults.margin, EXPECTED_DEFAULTS.margin, 'EBITDA margin');

console.log('✓ All default values match expected results\n');

// Test 2: With carbon credits
console.log('Test 2: With carbon credits enabled');
const withCarbon = calculateEconomics({ ...DEFAULT_PARAMS, includeCarbon: true });
assertClose(withCarbon.carbonRev, 2.52, 'Carbon credit revenue with toggle');
assertClose(withCarbon.totalIncome, 29.33 + 2.52, 'Total income with carbon');
console.log('✓ Carbon credits calculated correctly\n');

// Test 3: Extreme slider values (high prices)
console.log('Test 3: High price scenario');
const highPrices = calculateEconomics({
  h2Price: 8.0,
  coPrice: 1.2,
  elecPrice: 0.4,
  feedIncome: 150,
  includeCarbon: false
});

assert(highPrices.h2Rev > 20, 'H2 revenue should be high');
assert(highPrices.coRev > 30, 'CO revenue should be high');
assert(highPrices.elecCost > 14, 'Electricity cost should be high');
assert(highPrices.totalIncome > 55, 'Total income should be high');
assert(highPrices.ebitda > 0, 'EBITDA should be positive even with high costs');
console.log('✓ High price scenario calculates sensibly\n');

// Test 4: Extreme slider values (low prices, negative feedstock)
console.log('Test 4: Low price scenario with procurement cost');
const lowPrices = calculateEconomics({
  h2Price: 1.0,
  coPrice: 0.1,
  elecPrice: 0.05,
  feedIncome: -50, // procurement cost
  includeCarbon: false
});

assert(lowPrices.h2Rev < 3, 'H2 revenue should be low');
assert(lowPrices.coRev < 3, 'CO revenue should be low');
assert(lowPrices.feedRev < 0, 'Feedstock revenue should be negative (cost)');
assert(lowPrices.elecCost < 2, 'Electricity cost should be low');
// EBITDA could be negative in this scenario
console.log(`  Low scenario EBITDA: €${lowPrices.ebitda.toFixed(2)}m (may be negative)`);
console.log('✓ Low price scenario calculates sensibly\n');

// Test 5: Royalty scales with revenue
console.log('Test 5: Royalty scaling');
const baseline = calculateEconomics(DEFAULT_PARAMS);
const doublePrice = calculateEconomics({ ...DEFAULT_PARAMS, h2Price: 9.0, coPrice: 1.2 });

const revenueRatio = (doublePrice.h2Rev + doublePrice.coRev + doublePrice.feedRev) / 
                     (baseline.h2Rev + baseline.coRev + baseline.feedRev);
const royaltyRatio = doublePrice.royalty / baseline.royalty;

assertClose(revenueRatio, royaltyRatio, 'Royalty ratio vs revenue ratio');
console.log('✓ Royalty scales proportionally with revenue\n');

// Test 6: Margin bounds
console.log('Test 6: Margin bounds');
assert(defaults.margin >= 0 && defaults.margin <= 100, 'Margin should be between 0 and 100%');
assert(withCarbon.margin >= 0 && withCarbon.margin <= 100, 'Margin with carbon should be between 0 and 100%');
console.log('✓ Margins are within sensible bounds\n');

console.log('✅ All tests passed!');
console.log('\nDefault calculator output:');
console.log(`  Total income: €${defaults.totalIncome.toFixed(2)}m`);
console.log(`  EBITDA: €${defaults.ebitda.toFixed(2)}m`);
console.log(`  Margin: ${defaults.margin.toFixed(1)}%`);
console.log(`  Capex: €${defaults.capex.toFixed(2)}m`);
