import React, { useState } from 'react';
import { calculateEconomics, DEFAULT_PARAMS } from './economicsCalc.js';

const colors = {
  navy: '#073d58',
  cyan: '#009ac0',
  blue: '#1674bc',
  light: '#e8f1f5',
  gray: '#5a7a8a',
  lightGray: '#d5e1e7'
};

export function EconomicsCalculator() {
  const [h2Price, setH2Price] = useState(DEFAULT_PARAMS.h2Price);
  const [coPrice, setCoPrice] = useState(DEFAULT_PARAMS.coPrice);
  const [elecPrice, setElecPrice] = useState(DEFAULT_PARAMS.elecPrice);
  const [feedIncome, setFeedIncome] = useState(DEFAULT_PARAMS.feedIncome);
  const [includeCarbon, setIncludeCarbon] = useState(DEFAULT_PARAMS.includeCarbon);

  const results = calculateEconomics({
    h2Price,
    coPrice,
    elecPrice,
    feedIncome,
    includeCarbon
  });

  const fmt = (n, decimals = 2) => 
    n.toLocaleString('en-GB', { 
      minimumFractionDigits: decimals, 
      maximumFractionDigits: decimals 
    });

  const reset = () => {
    setH2Price(DEFAULT_PARAMS.h2Price);
    setCoPrice(DEFAULT_PARAMS.coPrice);
    setElecPrice(DEFAULT_PARAMS.elecPrice);
    setFeedIncome(DEFAULT_PARAMS.feedIncome);
    setIncludeCarbon(DEFAULT_PARAMS.includeCarbon);
  };

  return (
    <div style={{
      background: '#f9fafb',
      border: '1px solid #d5e1e7',
      borderRadius: '8px',
      padding: '32px',
      maxWidth: '900px',
      margin: '0 auto'
    }}>
      <h3 style={{
        fontSize: '24px',
        fontWeight: 600,
        color: colors.navy,
        marginBottom: '8px'
      }}>
        NZP Project Economics Calculator
      </h3>
      <p style={{
        fontSize: '14px',
        color: colors.gray,
        marginBottom: '28px'
      }}>
        5 MW facility, hydrogen and carbon monoxide production
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '32px',
        marginBottom: '32px'
      }}>
        {/* Controls */}
        <div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px',
              fontSize: '14px',
              color: colors.navy,
              fontWeight: 500
            }}>
              <span>H₂ price</span>
              <span>€{fmt(h2Price)}/kg</span>
            </label>
            <input
              type="range"
              min="1"
              max="8"
              step="0.1"
              value={h2Price}
              onChange={e => setH2Price(parseFloat(e.target.value))}
              style={{ width: '100%' }}
              aria-label={`Hydrogen price: €${fmt(h2Price)} per kilogram`}
              aria-valuetext={`€${fmt(h2Price)} per kilogram`}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              color: colors.gray,
              marginTop: '4px'
            }}>
              <span>€1.00</span>
              <span>€8.00</span>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px',
              fontSize: '14px',
              color: colors.navy,
              fontWeight: 500
            }}>
              <span>CO price</span>
              <span>€{fmt(coPrice)}/kg</span>
            </label>
            <input
              type="range"
              min="0.1"
              max="1.2"
              step="0.01"
              value={coPrice}
              onChange={e => setCoPrice(parseFloat(e.target.value))}
              style={{ width: '100%' }}
              aria-label={`CO price: €${fmt(coPrice)} per kilogram`}
              aria-valuetext={`€${fmt(coPrice)} per kilogram`}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              color: colors.gray,
              marginTop: '4px'
            }}>
              <span>€0.10</span>
              <span>€1.20</span>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px',
              fontSize: '14px',
              color: colors.navy,
              fontWeight: 500
            }}>
              <span>Grid electricity</span>
              <span>€{fmt(elecPrice)}/kWh</span>
            </label>
            <input
              type="range"
              min="0.05"
              max="0.4"
              step="0.01"
              value={elecPrice}
              onChange={e => setElecPrice(parseFloat(e.target.value))}
              style={{ width: '100%' }}
              aria-label={`Grid electricity price: €${fmt(elecPrice)} per kilowatt-hour`}
              aria-valuetext={`€${fmt(elecPrice)} per kilowatt-hour`}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              color: colors.gray,
              marginTop: '4px'
            }}>
              <span>€0.05</span>
              <span>€0.40</span>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px',
              fontSize: '14px',
              color: colors.navy,
              fontWeight: 500
            }}>
              <span>Net feedstock treatment income</span>
              <span>€{fmt(feedIncome)}/t</span>
            </label>
            <input
              type="range"
              min="-50"
              max="150"
              step="1"
              value={feedIncome}
              onChange={e => setFeedIncome(parseFloat(e.target.value))}
              style={{ width: '100%' }}
              aria-label={`Net feedstock treatment income: €${fmt(feedIncome)} per tonne`}
              aria-valuetext={`€${fmt(feedIncome)} per tonne`}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              color: colors.gray,
              marginTop: '4px'
            }}>
              <span>-€50/t procurement cost</span>
              <span>€150/t</span>
            </div>
          </div>

          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            fontSize: '14px',
            color: colors.navy
          }}>
            <input
              type="checkbox"
              checked={includeCarbon}
              onChange={e => setIncludeCarbon(e.target.checked)}
              aria-label="Include hypothetical carbon credit income"
            />
            <span>Include hypothetical carbon credit income</span>
          </label>
        </div>

        {/* Results */}
        <div>
          <div style={{
            background: 'white',
            border: '1px solid #d5e1e7',
            borderRadius: '6px',
            padding: '24px',
            marginBottom: '16px'
          }}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{
                fontSize: '13px',
                color: colors.gray,
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontWeight: 600
              }}>
                Annual income
              </div>
              <div style={{
                fontSize: '36px',
                fontWeight: 400,
                color: colors.navy,
                letterSpacing: '-0.02em'
              }}>
                €{fmt(results.totalIncome)}m
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{
                fontSize: '13px',
                color: colors.gray,
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontWeight: 600
              }}>
                Annual EBITDA
              </div>
              <div style={{
                fontSize: '36px',
                fontWeight: 400,
                color: results.ebitda >= 0 ? colors.cyan : '#d32f2f',
                letterSpacing: '-0.02em'
              }}>
                €{fmt(results.ebitda)}m
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{
                fontSize: '13px',
                color: colors.gray,
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontWeight: 600
              }}>
                EBITDA margin
              </div>
              <div style={{
                fontSize: '36px',
                fontWeight: 400,
                color: colors.navy,
                letterSpacing: '-0.02em'
              }}>
                {fmt(results.margin, 1)}%
              </div>
            </div>

            <div>
              <div style={{
                fontSize: '13px',
                color: colors.gray,
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontWeight: 600
              }}>
                Indicative total CAPEX
              </div>
              <div style={{
                fontSize: '24px',
                fontWeight: 500,
                color: colors.gray
              }}>
                €{fmt(results.capex)}m
              </div>
            </div>
          </div>

          <button
            onClick={reset}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #d5e1e7',
              background: 'white',
              color: colors.navy,
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Reset to reference assumptions
          </button>
        </div>
      </div>

      <div style={{
        marginTop: '28px',
        paddingTop: '24px',
        borderTop: '1px solid #d5e1e7'
      }}>
        <h4 style={{
          fontSize: '15px',
          fontWeight: 600,
          color: colors.navy,
          marginBottom: '14px'
        }}>
          Revenue and cost breakdown
        </h4>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          fontSize: '14px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: colors.gray }}>Hydrogen sales</span>
            <strong style={{ color: colors.navy }}>€{fmt(results.h2Rev)}m</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: colors.gray }}>CO sales</span>
            <strong style={{ color: colors.navy }}>€{fmt(results.coRev)}m</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: colors.gray }}>Net feedstock treatment</span>
            <strong style={{ color: colors.navy }}>€{fmt(results.feedRev)}m</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: colors.gray }}>Potential carbon credits</span>
            <strong style={{ color: colors.navy }}>€{fmt(results.carbonRev)}m</strong>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: '10px',
            borderTop: '1px solid #e8ecef'
          }}>
            <span style={{ color: colors.gray }}>Electricity cost</span>
            <strong style={{ color: '#d32f2f' }}>-€{fmt(results.elecCost)}m</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: colors.gray }}>Other operating costs</span>
            <strong style={{ color: '#d32f2f' }}>-€{fmt(results.otherOpex)}m</strong>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: '10px',
            marginTop: '8px',
            borderTop: '2px solid #d5e1e7'
          }}>
            <strong style={{ color: colors.navy, fontWeight: 700 }}>Annual EBITDA</strong>
            <strong style={{ color: results.ebitda >= 0 ? colors.cyan : '#d32f2f', fontWeight: 700 }}>€{fmt(results.ebitda)}m</strong>
          </div>
        </div>
      </div>

      <p style={{
        fontSize: '12px',
        lineHeight: '1.6',
        color: colors.gray,
        marginTop: '24px',
        paddingTop: '20px',
        borderTop: '1px solid #d5e1e7'
      }}>
        Illustrative sensitivity calculator derived from techno-economic model inputs. Holds production volumes, 
        recovery rates and fixed operating costs constant. Excludes financing, tax, working capital and additional 
        site-specific costs. Carbon credits are hypothetical and not verified.
      </p>
    </div>
  );
}
