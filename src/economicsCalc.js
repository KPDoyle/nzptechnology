/**
 * Economics calculator for NZP 5 MW facility
 * All monetary values in EUR millions
 */

// Physical constants (annual basis)
const H2_VOL_TONNES = 2509;
const CO_VOL_TONNES = 26539;
const FEED_VOL_TONNES = 32613;
const ELEC_MWH = 35.65e6; // 35.65 GWh = 35,650,000 kWh
const FIXED_OPEX_M = 3.06;
const CARBON_CREDIT_M = 2.52;
const REF_INCOME_M = 29.33; // reference income without carbon credits
const CAPEX_M = 53.9;

/**
 * Calculate economics for given prices
 * @param {Object} params
 * @param {number} params.h2Price - H2 price in EUR/kg
 * @param {number} params.coPrice - CO price in EUR/kg
 * @param {number} params.elecPrice - Electricity price in EUR/kWh
 * @param {number} params.feedIncome - Net feedstock treatment income in EUR/t (can be negative)
 * @param {boolean} params.includeCarbon - Include hypothetical carbon credit income
 * @returns {Object} Economics breakdown in EUR millions
 */
export function calculateEconomics({
  h2Price,
  coPrice,
  elecPrice,
  feedIncome,
  includeCarbon
}) {
  // Revenue streams (in EUR millions)
  const h2Rev = (H2_VOL_TONNES * 1000 * h2Price) / 1e6;
  const coRev = (CO_VOL_TONNES * 1000 * coPrice) / 1e6;
  const feedRev = (FEED_VOL_TONNES * feedIncome) / 1e6;
  const carbonRev = includeCarbon ? CARBON_CREDIT_M : 0;

  // Total income
  const totalIncome = h2Rev + coRev + feedRev + carbonRev;

  // Operating costs (in EUR millions)
  const elecCost = (ELEC_MWH * elecPrice) / 1e6;
  
  // Royalty scales with actual revenue vs reference revenue
  const royalty = 3.27 * (h2Rev + coRev + feedRev) / REF_INCOME_M;
  
  const otherOpex = royalty + FIXED_OPEX_M;

  // EBITDA
  const ebitda = totalIncome - elecCost - otherOpex;
  
  // Margin
  const margin = totalIncome > 0 ? (ebitda / totalIncome) * 100 : 0;

  return {
    h2Rev,
    coRev,
    feedRev,
    carbonRev,
    totalIncome,
    elecCost,
    royalty,
    fixedOpex: FIXED_OPEX_M,
    otherOpex,
    ebitda,
    margin,
    capex: CAPEX_M
  };
}

/**
 * Default assumptions for the calculator
 */
export const DEFAULT_PARAMS = {
  h2Price: 4.50,      // EUR/kg
  coPrice: 0.60,      // EUR/kg
  elecPrice: 0.21,    // EUR/kWh
  feedIncome: 64.75,  // EUR/t
  includeCarbon: false
};

/**
 * Expected results at default parameters (for validation)
 */
export const EXPECTED_DEFAULTS = {
  totalIncome: 29.33,
  h2Rev: 11.29,
  coRev: 15.92,
  feedRev: 2.11,
  carbonRev: 0,
  elecCost: 7.49,
  otherOpex: 6.33,
  ebitda: 15.51,
  margin: 52.9
};
