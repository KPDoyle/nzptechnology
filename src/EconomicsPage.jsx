import React from 'react';
import {Link} from 'react-router-dom';
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.js';
import TrendingUp from 'lucide-react/dist/esm/icons/trending-up.js';
import DollarSign from 'lucide-react/dist/esm/icons/dollar-sign.js';
import Sparkles from 'lucide-react/dist/esm/icons/sparkles.js';
import Target from 'lucide-react/dist/esm/icons/target.js';
import Boxes from 'lucide-react/dist/esm/icons/boxes.js';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import Zap from 'lucide-react/dist/esm/icons/zap.js';
import BarChart3 from 'lucide-react/dist/esm/icons/bar-chart-3.js';
import {EconomicsCalculator} from './EconomicsCalculator.jsx';
import {ProcessFlowDiagram,RevenueDonut,WaterfallChart,HeatRecoveryChart,ModuleIllustration,KPIBand,CapexBarChart} from './EconomicsGraphics.jsx';

const colors = {
  navy: '#073d58',
  cyan: '#009ac0',
  blue: '#1674bc',
  light: '#e8f1f5',
  gray: '#5a7a8a'
};

function Eyebrow({children}){return <div className="eyebrow"><span/>{children}</div>}

const driverIcons = [DollarSign, Sparkles, TrendingUp, Boxes, Target, Sparkles];

export function Economics({PageHero, CTA}) {
  const drivers = [
    ['01','Turning Waste into a Revenue-Generating Resource','Conventional manufacturing incurs significant raw-material costs. NZP can use suitable carbonaceous waste for which producers may pay a treatment or gate fee. Income from receiving feedstock plus income from the products made from it.'],
    ['02','Multiple High-Value Products','Syngas of H₂ and CO, building blocks for industrial hydrogen supply, chemical manufacturing, synthetic fuels, sustainable aviation fuel pathways, industrial decarbonisation, distributed electricity and heat. Flexibility to align production with local demand and long-term offtake.'],
    ['03','Engineering for Energy Efficiency','Integrated heat recovery reuses thermal energy, reducing external energy needs. For 5 MW the model targets ~1.5 MW lower steady-state electrical demand, ~26% of gross site demand. Lower energy use improves margins and reduces exposure to power price volatility.'],
    ['04','Modular Capital Investment','Standardised 2, 5 and 10 MW configurations; proprietary core plus established equipment. More repeatable engineering and project development; greater flexibility in capital deployment; capacity expansion aligned with feedstock and demand; standardisation across installations; reduced dependence on bespoke equipment.'],
    ['05','Industrial Technology Integration','Graphite electrode arc gasification plus established feedstock handling, gas cleaning, heat recovery, pressure swing adsorption and gas compression. Commercially available equipment engineered for NZP conditions improves maintainability, supply chain availability and delivery confidence.'],
    ['06','Additional Environmental Value','Displacing conventionally produced gases and fossil feedstocks may deliver significant environmental benefits. Depending on feedstock, end use, regulation and independent certification, these may create additional opportunities via incentives, low-carbon premiums and eligible carbon credits. NZP\'s core commercial proposition is assessed independently of these potential additional revenue streams.']
  ];

  const applications = [
    {title:'Hydrogen and Carbon Monoxide Production',desc:'Separation and recovery of H₂ and CO for industrial customers.',adv:'Access to higher-value industrial gas markets and multiple revenue streams.'},
    {title:'Industrial Synthesis Gas',desc:'Conditioned syngas to adjacent chemical facilities.',adv:'Potentially lower capital investment and reduced separation requirements.'},
    {title:'Synthetic Fuels and SAF',desc:'Syngas conditioned for Fischer-Tropsch and other synthesis pathways.',adv:'Emerging alternative fuel and circular feedstock markets.'},
    {title:'Distributed Power and Heat',desc:'Combined heat and power (CHP) configuration.',adv:'On-site energy generation, less reliance on external electricity, local energy sales.'}
  ];

  const characteristics = [
    ['Revenue-generating feedstock','Waste treatment income plus product revenues', DollarSign],
    ['High-value industrial products','H₂, CO and synthesis gas for industry', Sparkles],
    ['Integrated energy recovery','Heat reuse reduces operating costs', Zap],
    ['Modular industrial architecture','Standardised configurations, flexible deployment', Boxes],
    ['Multiple routes to market','Industrial gases, chemicals, fuels or power', BarChart3]
  ];

  return <>
    <PageHero label="Project economics" title="The Economics of Waste-to-Value" description="A new economic model for waste treatment, industrial feedstocks and energy production."/>
    
    <section className="section container">
      {/* Hero section with process flow */}
      <div style={{marginBottom:'60px'}}>
        <h2 style={{fontSize:'40px',fontWeight:400,lineHeight:'1.2',color:colors.navy,marginBottom:'24px'}}>
          Transforming Waste into Economic Value
        </h2>
        <p style={{fontSize:'20px',lineHeight:'1.6',color:colors.blue,marginBottom:'28px',fontWeight:500}}>
          Transforming the cost of waste into the value of industrial resources.
        </p>
        
        <div style={{marginBottom:'32px'}}>
          <ProcessFlowDiagram />
        </div>
        
        <p style={{fontSize:'17px',lineHeight:'1.7',color:colors.gray,maxWidth:'900px',marginBottom:'18px'}}>
          NZP's Ultra-High Temperature Plasma Arc Gasification (UHTPAG) technology is designed to transform carbonaceous waste streams into valuable industrial resources. By combining proprietary graphite electrode arc gasification technology with commercially available industrial processing equipment, NZP provides a modular platform designed to unlock the economic value contained within waste.
        </p>
        <p style={{fontSize:'17px',lineHeight:'1.7',color:colors.gray,maxWidth:'900px',marginBottom:'18px'}}>
          Rather than simply disposing of waste or recovering its energy through combustion, NZP creates opportunities to recover its chemical and energy value through hydrogen, carbon monoxide, synthesis gas, electricity and heat.
        </p>
        <p style={{fontSize:'18px',lineHeight:'1.7',color:colors.navy,fontWeight:500,maxWidth:'900px',marginTop:'28px'}}>
          <em>Waste becomes a resource. Treatment costs become commercial opportunities. Industrial production becomes more circular.</em>
        </p>
      </div>

      {/* KPI Band */}
      <KPIBand />

      {/* Facility metrics table */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Compelling Industrial Economics</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'28px'}}>Illustrative 5 MW NZP Facility</h2>
        <div style={{maxWidth:'820px'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'15px'}}>
            <thead>
              <tr style={{borderBottom:'2px solid '+colors.navy}}>
                <th style={{textAlign:'left',padding:'12px 8px',color:colors.navy,fontWeight:600}}>Metric</th>
                <th style={{textAlign:'right',padding:'12px 8px',color:colors.navy,fontWeight:600}}>Modelled Annual Output</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Waste processing capacity','32,600 t'],
                ['Hydrogen production before separation','2,788 t'],
                ['CO production before separation','29,488 t'],
                ['Hydrogen recovered for sale','2,509 t'],
                ['CO recovered for sale','26,539 t'],
                ['Net site electrical demand','4.32 MW'],
                ['Modelled steady-state heat recovery electrical demand reduction','26%']
              ].map(([metric,value],i)=>(
                <tr key={i} style={{borderBottom:'1px solid #d5e1e7'}}>
                  <td style={{padding:'14px 8px',color:colors.gray}}>{metric}</td>
                  <td style={{padding:'14px 8px',textAlign:'right',fontWeight:500,color:colors.navy}}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine-print" style={{marginTop:'20px'}}>
          Illustrative mature-operation performance based on the NZP techno-economic model. Actual performance is dependent on feedstock composition, plant configuration and operating conditions.
        </p>
      </div>

      {/* Six Drivers with icons */}
      <div style={{marginBottom:'70px'}}>
        <h2 style={{fontSize:'32px',marginBottom:'32px',color:colors.navy}}>Six Drivers of Economic Value</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(320px, 1fr))',gap:'24px'}}>
          {drivers.map(([num,title,desc],i)=>{
            const Icon = driverIcons[i];
            return (
              <div key={num} style={{padding:'28px 24px',border:'1px solid #d5e1e7',background:'#f9fafb',borderRadius:'4px'}}>
                <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'12px'}}>
                  <Icon size={22} color={colors.cyan} strokeWidth={1.5} />
                  <div style={{fontSize:'14px',fontWeight:600,color:colors.cyan,letterSpacing:'0.5px'}}>{num}</div>
                </div>
                <h3 style={{fontSize:'18px',fontWeight:600,color:colors.navy,marginBottom:'12px',lineHeight:'1.3'}}>{title}</h3>
                <p style={{fontSize:'14px',lineHeight:'1.6',color:colors.gray}}>{desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Revenue streams with donut */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Multiple Revenue Streams</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'28px'}}>€29.3 million illustrative annual income</h2>
        <div style={{maxWidth:'800px',marginBottom:'24px'}}>
          <RevenueDonut />
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',gap:'16px',marginTop:'28px'}}>
            {[
              {label:'Carbon monoxide',pct:54.3,amount:15.9,color:colors.blue},
              {label:'Hydrogen',pct:38.5,amount:11.3,color:colors.cyan},
              {label:'Waste treatment',pct:7.2,amount:2.1,color:'#95c7d8'}
            ].map((s,i)=>(
              <div key={i} style={{display:'flex',gap:'12px',alignItems:'center'}}>
                <span style={{width:'18px',height:'18px',background:s.color,flexShrink:0,borderRadius:'2px'}}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:'14px',color:colors.gray}}>{s.label}</div>
                  <div style={{fontSize:'16px',fontWeight:600,color:colors.navy}}>€{s.amount.toFixed(1)}m ({s.pct}%)</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="fine-print">Excludes carbon credits, subsidies and environmental premiums. Waste treatment income is net of modelled feedstock-related costs.</p>
      </div>

      {/* Operating economics with waterfall */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Operating Economics</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'28px'}}>From industrial production to operating profit</h2>
        <div style={{maxWidth:'100%',marginBottom:'24px'}}>
          <WaterfallChart />
        </div>
        <p className="fine-print" style={{marginTop:'24px'}}>€ million per annum, illustrative 5 MW facility.</p>
      </div>

      {/* Heat recovery with chart */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Heat Recovery</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'28px'}}>Engineering for lower energy costs</h2>
        <div style={{maxWidth:'100%',marginBottom:'24px'}}>
          <HeatRecoveryChart />
        </div>
        <p className="fine-print">
          Steady-state electrical demand, 5 MW facility. Based on a 1.5 MW engineering target, 8,147 steady-state operating hours and electricity at €0.21/kWh. Subject to engineering validation.
        </p>
      </div>

      {/* Modules with illustrations */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Modular Architecture</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'28px'}}>Standard module configurations</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',gap:'24px',marginBottom:'20px'}}>
          {[2,5,10].map(mw=>(
            <div key={mw} style={{padding:'20px',border:'2px solid #d5e1e7',borderRadius:'4px',background:'#f9fafb'}}>
              <ModuleIllustration size={mw} />
            </div>
          ))}
        </div>
        <p className="fine-print">Standard module configurations from the TEA. Equipment illustrations are conceptual; nominal feedstock capacities are before operational availability adjustments.</p>
      </div>

      {/* Applications with icons */}
      <div style={{marginBottom:'70px'}}>
        <h2 style={{fontSize:'32px',marginBottom:'28px',color:colors.navy}}>One Technology Platform. Multiple Commercial Applications.</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',gap:'20px',marginBottom:'32px'}}>
          {applications.map((app,i)=>{
            const Icon = [TrendingUp,Sparkles,Target,Boxes][i];
            return (
              <div key={i} style={{padding:'24px',border:'1px solid #d5e1e7',borderRadius:'4px',background:'#f9fafb'}}>
                <Icon size={24} color={colors.cyan} strokeWidth={1.5} style={{marginBottom:'12px'}} />
                <h3 style={{fontSize:'17px',fontWeight:600,color:colors.navy,marginBottom:'12px',lineHeight:'1.3'}}>{app.title}</h3>
                <p style={{fontSize:'14px',lineHeight:'1.6',color:colors.gray,marginBottom:'12px'}}>{app.desc}</p>
                <p style={{fontSize:'13px',lineHeight:'1.5',color:colors.blue}}><strong>Advantage:</strong> {app.adv}</p>
              </div>
            );
          })}
        </div>

        {/* Use-case capex */}
        <div style={{maxWidth:'900px',overflowX:'auto'}}>
          <h3 style={{fontSize:'20px',fontWeight:600,color:colors.navy,marginBottom:'18px'}}>Four distinct commercial business cases</h3>
          <CapexBarChart />
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'14px',marginTop:'24px'}}>
            <thead>
              <tr style={{borderBottom:'2px solid '+colors.navy}}>
                <th style={{textAlign:'left',padding:'12px 8px',color:colors.navy,fontWeight:600}}>Application</th>
                <th style={{textAlign:'left',padding:'12px 8px',color:colors.navy,fontWeight:600}}>Principal Output</th>
                <th style={{textAlign:'right',padding:'12px 8px',color:colors.navy,fontWeight:600}}>Modelled Initial CAPEX*</th>
                <th style={{textAlign:'left',padding:'12px 8px',color:colors.navy,fontWeight:600}}>Differentiator</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['UC01 Industrial gases','Hydrogen and CO','€47.3m','Higher-value separated industrial gases'],
                ['UC02-CF Chemical feedstock','Synthesis gas','€44.3m','Lowest initial capital requirement'],
                ['UC02-FT Synthetic fuels','FT-conditioned syngas','€46.8m','Access to synthetic fuels and SAF supply chains'],
                ['UC03-PW Power and heat','Electricity and thermal energy','€49.3m','Potential for internal electrical self-supply and energy exports']
              ].map(([app,output,capex,diff],i)=>(
                <tr key={i} style={{borderBottom:'1px solid #d5e1e7'}}>
                  <td style={{padding:'12px 8px',color:colors.navy,fontWeight:500}}>{app}</td>
                  <td style={{padding:'12px 8px',color:colors.gray}}>{output}</td>
                  <td style={{padding:'12px 8px',textAlign:'right',fontWeight:600,color:colors.blue}}>{capex}</td>
                  <td style={{padding:'12px 8px',color:colors.gray,fontSize:'13px'}}>{diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fine-print" style={{marginTop:'16px'}}>
            *Initial capital requirements from the TEA use-case worksheets. A further €6.54 million HRSG allowance applies to the first three cases. Figures are indicative and subject to project-specific engineering.
          </p>
        </div>
      </div>

      {/* CHP panel */}
      <div style={{marginBottom:'70px',padding:'28px',background:'#f0f4f7',borderRadius:'4px'}}>
        <Eyebrow>Power and Heat Production Opportunity</Eyebrow>
        <h3 style={{fontSize:'22px',fontWeight:600,color:colors.navy,marginTop:'12px',marginBottom:'20px'}}>
          Alternative CHP configuration, modelled 5 MW
        </h3>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',gap:'18px',marginBottom:'20px'}}>
          {[
            ['8.22 MW','Gross electrical generation'],
            ['3.72 MW','Net electrical export'],
            ['30.3 GWh','Annual electricity export'],
            ['74.1 GWh','Potential annual heat output']
          ].map(([value,label],i)=>(
            <div key={i} style={{padding:'20px',background:'white',border:'1px solid #d5e1e7',borderRadius:'4px'}}>
              <div style={{fontSize:'26px',fontWeight:600,color:colors.navy,marginBottom:'4px'}}>{value}</div>
              <div style={{fontSize:'13px',color:colors.gray,lineHeight:'1.4'}}>{label}</div>
            </div>
          ))}
        </div>
        <p className="fine-print" style={{marginBottom:'12px'}}>
          Alternative to industrial gas production, not additional to it. Subject to syngas engine compatibility, internal consumption, heat utilisation and offtake validation.
        </p>
        <p style={{fontSize:'15px',lineHeight:'1.6',color:colors.navy}}>
          Particularly relevant for industrial parks, energy-intensive manufacturing and other high-value distributed energy users.
        </p>
      </div>

      {/* Illustrative project economics */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Illustrative Project Economics</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'28px'}}>
          5 MW Hydrogen and Carbon Monoxide Production Facility
        </h2>
        <div style={{maxWidth:'650px'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:'15px'}}>
            <tbody>
              {[
                ['Hydrogen sales','€11.3m'],
                ['CO sales','€15.9m'],
                ['Net waste treatment income','€2.1m'],
                ['Total income','€29.3m',colors.navy,600],
                ['Modelled operating costs','-€13.8m'],
                ['Illustrative annual EBITDA','€15.5m',colors.cyan,600]
              ].map(([label,value,color=colors.navy,weight=400],i)=>(
                <tr key={i} style={{borderBottom:'1px solid #d5e1e7'}}>
                  <td style={{padding:'14px 8px',color:colors.gray}}>{label}</td>
                  <td style={{padding:'14px 8px',textAlign:'right',fontWeight:weight,color:color,fontSize:weight===600?'18px':'15px'}}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine-print" style={{marginTop:'20px'}}>
          ~32,600 t/yr facility. These illustrative economics exclude potential carbon credit revenues and additional environmental incentives. Individual project performance is determined by feedstock availability, treatment agreements, product specifications, energy supply costs, equipment performance and long-term industrial offtake arrangements.
        </p>
      </div>

      {/* Calculator */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Interactive Calculator</Eyebrow>
        <EconomicsCalculator />
      </div>

      {/* Building value */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Building Long-Term Industrial Value</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'24px'}}>From waste disposal to resource production</h2>
        <p style={{fontSize:'17px',lineHeight:'1.7',color:colors.gray,maxWidth:'820px',marginBottom:'18px'}}>
          A distributed network of facilities near waste generation and industrial demand, aligning waste suppliers, industrial customers, technology partners and infrastructure investors.
        </p>
        <p style={{fontSize:'18px',lineHeight:'1.7',color:colors.navy,fontWeight:500,maxWidth:'820px'}}>
          <em>From waste disposal to resource production. From a single treatment process to multiple commercial opportunities.</em>
        </p>
      </div>

      {/* Five characteristics */}
      <div style={{marginBottom:'70px'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',gap:'16px'}}>
          {characteristics.map(([title,desc,Icon],i)=>(
            <div key={i} style={{padding:'20px',border:'1px solid #d5e1e7',background:'#f9fafb',borderRadius:'4px'}}>
              <Icon size={24} strokeWidth={1.5} color={colors.cyan} style={{marginBottom:'12px'}}/>
              <h4 style={{fontSize:'15px',fontWeight:600,color:colors.navy,marginBottom:'8px'}}>{title}</h4>
              <p style={{fontSize:'13px',color:colors.gray,lineHeight:'1.5'}}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Explore */}
      <div style={{marginBottom:'70px'}}>
        <Eyebrow>Explore Your Project</Eyebrow>
        <h2 style={{fontSize:'32px',marginTop:'20px',marginBottom:'24px'}}>Project-specific techno-economic assessment</h2>
        <p style={{fontSize:'16px',lineHeight:'1.7',color:colors.gray,maxWidth:'820px',marginBottom:'18px'}}>
          NZP undertakes project-specific techno-economic assessments to evaluate feedstock availability and composition; module size; industrial gas production potential; energy requirements and heat recovery; product offtake; capital and operating expenditure; potential investment returns; environmental performance.
        </p>
        <div className="note" style={{marginTop:'28px'}}>
          <ShieldCheck/>
          <div>
            <p><strong>Subject to an NZP site survey and feedstock assessment FEL1 Feasibility.</strong></p>
          </div>
        </div>
      </div>

      {/* Closing banner with FIXED CONTRAST */}
      <div style={{
        marginBottom:'70px',
        padding:'40px',
        background:'linear-gradient(135deg, #073d58 0%, #1674bc 100%)',
        borderRadius:'8px',
        color:'white',
        textAlign:'center'
      }}>
        <h2 style={{fontSize:'36px',fontWeight:400,marginBottom:'20px',lineHeight:'1.3'}}>
          The Future of Waste Is Not Disposal.<br/>It Is Industrial Production.
        </h2>
        <p style={{
          fontSize:'17px',
          lineHeight:'1.7',
          maxWidth:'820px',
          margin:'0 auto',
          color:'rgba(255,255,255,0.95)'
        }}>
          NZP brings together advanced gasification technology, established industrial engineering and flexible commercial applications to unlock the economic value of waste. Creating new industrial resources, new revenue streams and new opportunities for sustainable economic growth.
        </p>
      </div>

      <p className="fine-print" style={{marginTop:'50px',paddingTop:'30px',borderTop:'1px solid #d5e1e7',maxWidth:'900px'}}>
        All performance and financial figures are illustrative engineering and techno-economic projections, not independently verified commercial operating results or guaranteed investment returns. Project economics are subject to detailed engineering, validation, permitting, procurement and contractual arrangements.
      </p>
    </section>
    
    <CTA/>
  </>;
}
