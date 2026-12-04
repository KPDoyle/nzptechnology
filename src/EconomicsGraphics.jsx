import React from 'react';

// Color palette
const colors = {
  navy: '#073d58',
  cyan: '#009ac0',
  blue: '#1674bc',
  light: '#e8f1f5',
  gray: '#5a7a8a',
  lightGray: '#d5e1e7'
};

export function ProcessFlowDiagram() {
  return (
    <svg viewBox="0 0 1200 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="process-flow-title process-flow-desc">
      <title id="process-flow-title">NZP Process Flow</title>
      <desc id="process-flow-desc">Waste feedstock flows through graphite electrode arc gasifier, then gas clean-up and heat recovery, producing hydrogen, carbon monoxide, synthesis gas, power and heat</desc>
      
      {/* Feedstock input */}
      <rect x="50" y="150" width="150" height="100" fill={colors.light} stroke={colors.navy} strokeWidth="2" rx="4"/>
      <text x="125" y="190" textAnchor="middle" fontSize="14" fontWeight="600" fill={colors.navy}>Waste</text>
      <text x="125" y="210" textAnchor="middle" fontSize="14" fontWeight="600" fill={colors.navy}>Feedstock</text>
      
      {/* Arrow 1 */}
      <line x1="200" y1="200" x2="270" y2="200" stroke={colors.blue} strokeWidth="3" markerEnd="url(#arrowhead)"/>
      
      {/* Gasifier */}
      <rect x="270" y="130" width="200" height="140" fill={colors.navy} stroke={colors.navy} strokeWidth="2" rx="4"/>
      <text x="370" y="175" textAnchor="middle" fontSize="13" fontWeight="600" fill="white">Graphite Electrode</text>
      <text x="370" y="195" textAnchor="middle" fontSize="13" fontWeight="600" fill="white">Arc Gasifier</text>
      <text x="370" y="215" textAnchor="middle" fontSize="12" fill={colors.cyan}>Ultra-high temp</text>
      <circle cx="370" cy="245" r="8" fill={colors.cyan} opacity="0.6"/>
      <circle cx="350" cy="250" r="6" fill={colors.cyan} opacity="0.4"/>
      <circle cx="390" cy="250" r="6" fill={colors.cyan} opacity="0.4"/>
      
      {/* Arrow 2 */}
      <line x1="470" y1="200" x2="540" y2="200" stroke={colors.blue} strokeWidth="3" markerEnd="url(#arrowhead)"/>
      
      {/* Gas cleanup */}
      <rect x="540" y="150" width="180" height="100" fill={colors.light} stroke={colors.blue} strokeWidth="2" rx="4"/>
      <text x="630" y="185" textAnchor="middle" fontSize="13" fontWeight="600" fill={colors.navy}>Gas Clean-up &</text>
      <text x="630" y="205" textAnchor="middle" fontSize="13" fontWeight="600" fill={colors.navy}>Heat Recovery</text>
      <rect x="600" y="215" width="60" height="20" fill={colors.cyan} opacity="0.3" rx="2"/>
      
      {/* Arrows to outputs */}
      <line x1="720" y1="180" x2="790" y2="120" stroke={colors.blue} strokeWidth="2" markerEnd="url(#arrowhead)"/>
      <line x1="720" y1="200" x2="790" y2="200" stroke={colors.blue} strokeWidth="2" markerEnd="url(#arrowhead)"/>
      <line x1="720" y1="220" x2="790" y2="280" stroke={colors.blue} strokeWidth="2" markerEnd="url(#arrowhead)"/>
      
      {/* Outputs */}
      <rect x="790" y="80" width="160" height="80" fill="white" stroke={colors.cyan} strokeWidth="2" rx="4"/>
      <text x="870" y="110" textAnchor="middle" fontSize="13" fontWeight="600" fill={colors.navy}>Hydrogen</text>
      <text x="870" y="130" textAnchor="middle" fontSize="13" fontWeight="600" fill={colors.navy}>Carbon Monoxide</text>
      <text x="870" y="145" textAnchor="middle" fontSize="11" fill={colors.gray}>Synthesis Gas</text>
      
      <rect x="790" y="240" width="160" height="80" fill="white" stroke={colors.blue} strokeWidth="2" rx="4"/>
      <text x="870" y="270" textAnchor="middle" fontSize="13" fontWeight="600" fill={colors.navy}>Power & Heat</text>
      <text x="870" y="290" textAnchor="middle" fontSize="11" fill={colors.gray}>Useful energy</text>
      <text x="870" y="305" textAnchor="middle" fontSize="11" fill={colors.gray}>recovered</text>
      
      {/* Arrow marker definition */}
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill={colors.blue} />
        </marker>
      </defs>
    </svg>
  );
}

export function RevenueDonut() {
  const data = [
    { label: 'CO', value: 15.9, pct: 54.3, color: colors.blue },
    { label: 'H₂', value: 11.3, pct: 38.5, color: colors.cyan },
    { label: 'Waste', value: 2.1, pct: 7.2, color: '#95c7d8' }
  ];
  
  let cumulativePercent = 0;
  
  function getCoordinatesForPercent(percent) {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  }
  
  const slices = data.map((slice) => {
    const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
    cumulativePercent += slice.pct / 100;
    const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
    const largeArcFlag = slice.pct > 50 ? 1 : 0;
    
    const pathData = [
      `M ${startX} ${startY}`,
      `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
      `L 0 0`,
    ].join(' ');
    
    return { ...slice, pathData };
  });
  
  return (
    <svg viewBox="-1.2 -1.2 2.4 2.4" style={{ maxWidth: '400px', margin: '0 auto' }} role="img" aria-labelledby="revenue-donut-title">
      <title id="revenue-donut-title">Revenue breakdown by product</title>
      {slices.map((slice, i) => (
        <path key={i} d={slice.pathData} fill={slice.color} stroke="white" strokeWidth="0.02" />
      ))}
      <circle cx="0" cy="0" r="0.5" fill="white" />
      <text x="0" y="-0.05" textAnchor="middle" fontSize="0.2" fontWeight="600" fill={colors.navy}>€29.3m</text>
      <text x="0" y="0.15" textAnchor="middle" fontSize="0.12" fill={colors.gray}>Total</text>
    </svg>
  );
}

export function WaterfallChart() {
  const data = [
    { label: 'H₂', value: 11.29, type: 'positive', cumulative: 11.29 },
    { label: 'CO', value: 15.92, type: 'positive', cumulative: 27.21 },
    { label: 'Feedstock', value: 2.11, type: 'positive', cumulative: 29.33 },
    { label: 'Income', value: 29.33, type: 'total', cumulative: 29.33 },
    { label: 'Electricity', value: -7.49, type: 'negative', cumulative: 21.84 },
    { label: 'Other OpEx', value: -6.33, type: 'negative', cumulative: 15.51 },
    { label: 'EBITDA', value: 15.51, type: 'total', cumulative: 15.51 }
  ];
  
  const maxValue = 30;
  const barWidth = 100;
  const gap = 30;
  const chartHeight = 300;
  const leftPad = 50;
  const baseline = 350;
  const chartWidth = data.length * (barWidth + gap) + gap + leftPad;
  
  return (
    <svg viewBox={`0 0 ${chartWidth} 450`} xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="waterfall-title waterfall-desc" style={{ overflow: 'visible' }}>
      <title id="waterfall-title">Operating Economics Waterfall</title>
      <desc id="waterfall-desc">Income from H2, CO, and feedstock totaling EUR 29.33m, minus electricity costs of EUR 7.49m and other operating costs of EUR 6.33m, resulting in EBITDA of EUR 15.51m</desc>
      
      {/* Grid lines */}
      {[0, 10, 20, 30].map(val => (
        <g key={val}>
          <line x1={leftPad} y1={baseline - (val / maxValue) * chartHeight} x2={chartWidth} y2={baseline - (val / maxValue) * chartHeight} 
            stroke={colors.lightGray} strokeWidth="1" strokeDasharray="4"/>
          <text x={leftPad - 10} y={baseline - (val / maxValue) * chartHeight + 5} fontSize="12" fill={colors.gray} textAnchor="end">€{val}m</text>
        </g>
      ))}
      
      {/* Bars */}
      {data.map((item, i) => {
        const x = leftPad + gap + i * (barWidth + gap);
        let barHeight, barY, barColor;
        
        if (item.type === 'total') {
          barHeight = (Math.abs(item.value) / maxValue) * chartHeight;
          barY = baseline - barHeight;
          barColor = colors.navy;
        } else if (item.type === 'positive') {
          barHeight = (item.value / maxValue) * chartHeight;
          const prevCumulative = i > 0 ? data[i-1].cumulative : 0;
          barY = baseline - ((prevCumulative + item.value) / maxValue) * chartHeight;
          barColor = colors.cyan;
        } else {
          barHeight = (Math.abs(item.value) / maxValue) * chartHeight;
          const prevCumulative = data[i-1].cumulative;
          barY = baseline - (prevCumulative / maxValue) * chartHeight;
          barColor = '#d32f2f';
        }
        
        return (
          <g key={i}>
            {/* Connector line */}
            {i < data.length - 1 && item.type !== 'total' && (
              <line 
                x1={x + barWidth} 
                y1={baseline - (item.cumulative / maxValue) * chartHeight} 
                x2={x + barWidth + gap} 
                y2={baseline - (item.cumulative / maxValue) * chartHeight} 
                stroke={colors.gray} 
                strokeWidth="1.5" 
                strokeDasharray="4"
              />
            )}
            
            {/* Bar */}
            <rect x={x} y={barY} width={barWidth} height={barHeight} fill={barColor} rx="2"/>
            
            {/* Value label */}
            <text x={x + barWidth / 2} y={barY - 8} textAnchor="middle" fontSize="13" fontWeight="600" fill={colors.navy}>
              €{Math.abs(item.value).toFixed(2)}m
            </text>
            
            {/* Category label */}
            <text x={x + barWidth / 2} y="380" textAnchor="middle" fontSize="12" fill={colors.gray}>
              {item.label}
            </text>
          </g>
        );
      })}
      
      {/* Annotations - moved below chart */}
      <text x={leftPad} y="420" fontSize="13" fontWeight="500" fill={colors.navy}>
        Margin: 52.9%
      </text>
      <text x={leftPad + 150} y="420" fontSize="11" fill={colors.gray}>
        Carbon credit income included: €0
      </text>
    </svg>
  );
}

export function HeatRecoveryChart() {
  const gross = 5.815;
  const net = 4.315;
  const recovered = gross - net;
  const pct = (recovered / gross) * 100;
  
  const barHeight = 60;
  const maxWidth = 500;
  
  return (
    <svg viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="heat-recovery-title" style={{ overflow: 'visible' }}>
      <title id="heat-recovery-title">Heat Recovery Comparison</title>
      
      {/* Gross bar */}
      <text x="10" y="50" fontSize="13" fontWeight="600" fill={colors.gray}>Gross Site Demand</text>
      <rect x="10" y="60" width={(gross / gross) * maxWidth} height={barHeight} fill={colors.lightGray} stroke={colors.gray} strokeWidth="2" rx="3"/>
      <text x="20" y="95" fontSize="16" fontWeight="600" fill={colors.navy}>{gross} MW</text>
      
      {/* Net bar with recovered section highlighted */}
      <text x="10" y="150" fontSize="13" fontWeight="600" fill={colors.cyan}>Net with Heat Recovery</text>
      <rect x="10" y="160" width={(net / gross) * maxWidth} height={barHeight} fill={colors.cyan} stroke={colors.cyan} strokeWidth="2" rx="3"/>
      <rect x={(net / gross) * maxWidth + 10} y="160" width={(recovered / gross) * maxWidth} height={barHeight} 
        fill="url(#hatch)" stroke={colors.cyan} strokeWidth="2" rx="3"/>
      <text x="20" y="195" fontSize="16" fontWeight="600" fill="white">{net} MW</text>
      <text x={(net / gross) * maxWidth + 20} y="195" fontSize="13" fontWeight="600" fill={colors.navy}>
        +{recovered} MW
      </text>
      
      {/* Annotation */}
      <text x="520" y="110" fontSize="20" fontWeight="600" fill={colors.cyan}>{pct.toFixed(1)}%</text>
      <text x="520" y="130" fontSize="11" fill={colors.gray}>demand</text>
      <text x="520" y="143" fontSize="11" fill={colors.gray}>reduction</text>
      
      {/* Avoided cost callout */}
      <text x="10" y="235" fontSize="12" fill={colors.gray}>Avoided cost: €2.57m annually</text>
      
      {/* Hatch pattern */}
      <defs>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="8" height="8">
          <path d="M-2,2 l4,-4 M0,8 l8,-8 M6,10 l4,-4" stroke={colors.cyan} strokeWidth="1.5" />
        </pattern>
      </defs>
    </svg>
  );
}

export function ModuleIllustration({ size }) {
  const scale = size === 2 ? 0.7 : size === 5 ? 1 : 1.5;
  const moduleCount = size === 2 ? 1 : size === 5 ? 2 : 4;
  const capacity = size === 2 ? '~14,000' : size === 5 ? '~35,000' : '~70,000';
  const deployment = size === 2 ? 'Local' : size === 5 ? 'Industrial' : 'Larger-scale';
  
  return (
    <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`${size} MW module illustration`}>
      <g transform={`translate(100, 110) scale(${scale})`}>
        {/* Base/foundation */}
        <rect x="-70" y="30" width="140" height="8" fill={colors.lightGray} stroke={colors.gray} strokeWidth="1"/>
        
        {/* Container modules - scaled by count */}
        {Array.from({length: moduleCount}).map((_, idx) => {
          const xOffset = moduleCount === 1 ? 0 : (idx - (moduleCount-1)/2) * 25;
          const zOffset = idx * -3;
          return (
            <g key={idx} transform={`translate(${xOffset}, ${zOffset})`}>
              {/* Container box (isometric view) */}
              <path d="M -35 -5 L -35 20 L 35 20 L 35 -5 Z" fill={colors.light} stroke={colors.navy} strokeWidth="1.5"/>
              <path d="M -35 -5 L -30 -10 L 40 -10 L 35 -5 Z" fill="#c5dbe6" stroke={colors.navy} strokeWidth="1.5"/>
              <path d="M 35 -5 L 40 -10 L 40 15 L 35 20 Z" fill="#a8c7d6" stroke={colors.navy} strokeWidth="1.5"/>
              {/* Container details */}
              <line x1="-20" y1="0" x2="-20" y2="18" stroke={colors.cyan} strokeWidth="1"/>
              <line x1="20" y1="0" x2="20" y2="18" stroke={colors.cyan} strokeWidth="1"/>
            </g>
          );
        })}
        
        {/* Central gasifier vessel */}
        <ellipse cx="0" cy="-15" rx="15" ry="8" fill={colors.navy} stroke={colors.navy} strokeWidth="1.5"/>
        <rect x="-15" y="-15" width="30" height="30" fill={colors.navy} stroke={colors.navy} strokeWidth="1.5"/>
        <ellipse cx="0" cy="15" rx="15" ry="8" fill="#05283a" stroke={colors.navy} strokeWidth="1.5"/>
        <circle cx="0" cy="0" r="6" fill={colors.cyan} opacity="0.7"/>
        <circle cx="-5" cy="-3" r="3" fill={colors.cyan} opacity="0.5"/>
        <circle cx="5" cy="3" r="3" fill={colors.cyan} opacity="0.5"/>
        
        {/* Stack/exhaust */}
        <rect x="-6" y="-50" width="12" height="35" fill={colors.gray} stroke={colors.navy} strokeWidth="1.5"/>
        <rect x="-8" y="-53" width="16" height="4" fill={colors.gray} stroke={colors.navy} strokeWidth="1.5"/>
        <circle cx="-4" cy="-58" r="1.5" fill={colors.cyan} opacity="0.4"/>
        <circle cx="4" cy="-60" r="1.5" fill={colors.cyan} opacity="0.4"/>
        
        {/* Piping network */}
        <path d="M 15 0 L 40 0 L 40 10" fill="none" stroke={colors.blue} strokeWidth="2.5"/>
        <path d="M -15 5 L -45 5 L -45 15" fill="none" stroke={colors.blue} strokeWidth="2.5"/>
        <path d="M 0 15 L 0 25 L 20 25" fill="none" stroke={colors.blue} strokeWidth="2"/>
        <circle cx="40" cy="10" r="2" fill={colors.blue}/>
        <circle cx="-45" cy="15" r="2" fill={colors.blue}/>
        
        {/* Control cabinet */}
        <rect x="48" y="10" width="20" height="20" fill="white" stroke={colors.navy} strokeWidth="1.5" rx="1"/>
        <rect x="51" y="13" width="14" height="6" fill={colors.cyan} opacity="0.3"/>
        <line x1="52" y1="22" x2="63" y2="22" stroke={colors.gray} strokeWidth="1"/>
        <line x1="52" y1="25" x2="63" y2="25" stroke={colors.gray} strokeWidth="1"/>
        <circle cx="54" cy="27" r="1" fill={colors.cyan}/>
      </g>
      
      {/* Labels */}
      <text x="100" y="170" textAnchor="middle" fontSize="18" fontWeight="600" fill={colors.navy}>{size} MW</text>
      <text x="100" y="190" textAnchor="middle" fontSize="14" fontWeight="500" fill={colors.blue}>{capacity} t/yr</text>
      <text x="100" y="208" textAnchor="middle" fontSize="12" fill={colors.gray}>{deployment} deployment</text>
    </svg>
  );
}

export function CapexBarChart() {
  const data = [
    { label: 'UC02-CF\nChemical feedstock', value: 44.3, highlight: true },
    { label: 'UC02-FT\nSynthetic fuels', value: 46.8 },
    { label: 'UC01\nIndustrial gases', value: 47.3 },
    { label: 'UC03-PW\nPower and heat', value: 49.3 }
  ];
  
  const maxValue = 50;
  const barHeight = 50;
  const barGap = 15;
  const chartHeight = data.length * (barHeight + barGap);
  const rightPad = 90;
  
  return (
    <svg viewBox={`0 0 ${600 + rightPad} ${chartHeight + 40}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="capex-chart-title" style={{ overflow: 'visible' }}>
      <title id="capex-chart-title">Use-case capital expenditure comparison</title>
      
      {data.map((item, i) => {
        const y = i * (barHeight + barGap) + 20;
        const barWidth = (item.value / maxValue) * 450;
        const barColor = item.highlight ? colors.cyan : colors.navy;
        
        return (
          <g key={i}>
            <rect x="140" y={y} width={barWidth} height={barHeight} fill={barColor} opacity="0.85" rx="3"/>
            <text x="10" y={y + barHeight / 2 + 5} fontSize="13" fontWeight="500" fill={colors.navy}>
              {item.label.split('\n').map((line, j) => (
                <tspan key={j} x="10" dy={j === 0 ? 0 : 14}>{line}</tspan>
              ))}
            </text>
            <text x={barWidth + 150} y={y + barHeight / 2 + 5} fontSize="15" fontWeight="600" fill={colors.navy}>
              €{item.value}m
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function KPIBand() {
  const kpis = [
    { value: '32,600', unit: 't waste/yr', label: 'Waste processed annually' },
    { value: '€29.3m', unit: 'per year', label: 'Annual income' },
    { value: '29,048', unit: 't gases/yr', label: 'Industrial gases recovered' },
    { value: '€15.5m', unit: 'excl. carbon', label: 'Illustrative EBITDA' }
  ];
  
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', margin: '32px 0' }}>
      {kpis.map((kpi, i) => (
        <div key={i} style={{ 
          padding: '28px 24px', 
          background: 'white', 
          border: `2px solid ${colors.lightGray}`,
          borderRadius: '6px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', fontWeight: 400, color: colors.navy, marginBottom: '6px', letterSpacing: '-0.01em' }}>
            {kpi.value}
          </div>
          <div style={{ fontSize: '13px', color: colors.cyan, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>
            {kpi.unit}
          </div>
          <div style={{ fontSize: '13px', color: colors.gray, lineHeight: '1.4' }}>
            {kpi.label}
          </div>
        </div>
      ))}
    </div>
  );
}
