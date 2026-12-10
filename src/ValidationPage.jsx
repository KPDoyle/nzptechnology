import React from 'react';
import {Link} from 'react-router-dom';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.js';

export default function ValidationPage({PageHero, SectionHead, Eyebrow, Button, CTA}) {
  return <>
    <PageHero 
      label="How we validate / Technology readiness" 
      title={<>What is established.<br/>What each project must prove.</>}
      description="Component and technology-class evidence supports the underlying conversion functions. The decisive open question is sustained integration in the specific NZP configuration."
    />
    
    <section id="industrial-building-blocks" className="section container">
      <SectionHead 
        label="The evidence foundation"
        title="Established industrial building blocks."
        description="Submerged-arc furnace engineering, thermochemical conversion mechanisms and commercial gas-treatment technologies have established precedents. These support the core technical route."
      />
      <div className="three-grid">
        <div className="simple-card">
          <h3>Industrial furnace platform</h3>
          <p>Longstanding industrial submerged-arc furnace operation establishes that graphite-electrode furnace systems can deliver intense heat, handle mineral burdens and recover reducing gas at industrial scale.</p>
          <p className="fine-print">Metallurgical reference is not a waste-to-H₂ performance reference. NZP geometry, power supply and gas containment require confirmation.</p>
        </div>
        <div className="simple-card">
          <h3>Thermochemical conversion</h3>
          <p>High-temperature conversion of carbon-bearing material into hydrogen- and CO-containing gas has been demonstrated in various configurations, including graphite-electrode systems.</p>
          <p className="fine-print">Gas composition, yields and tar performance without a plasma torch (in this furnace configuration) depend on the specific NZP configuration and feed. Technology-class evidence does not transfer performance by assumption.</p>
        </div>
        <div className="simple-card">
          <h3>Gas treatment functions</h3>
          <p>Conventional gas-cleaning, conditioning and separation equipment is commercially available. Hydrogen pressure swing adsorption (PSA) and CO separation routes have established industrial applications.</p>
          <p className="fine-print">Supplier design, measured feed-gas envelope, product purity and recovery must match the downstream requirement. Each pathway needs equipment-specific validation.</p>
        </div>
      </div>
    </section>

    <section className="value-section">
      <div className="container">
        <SectionHead 
          label="Technology-class test evidence"
          title="INEL/USBM 1996 graphite-electrode demonstration."
          description="Independent government test evidence from the Idaho National Engineering Laboratory demonstrates high-temperature graphite-electrode conversion of waste material."
        />
        <div className="evidence-highlight">
          <div className="evidence-stats">
            <div>
              <span className="stat-number">800 kVA</span>
              <span className="stat-label">Graphite-electrode submerged-arc furnace</span>
            </div>
            <div>
              <span className="stat-number">369 lb/h avg</span>
              <span className="stat-label">Demonstrated throughput (peak 1,200 lb/h)</span>
            </div>
            <div>
              <span className="stat-number">0.64 kWh/lb</span>
              <span className="stat-label">Measured electrical intensity</span>
            </div>
            <div>
              <span className="stat-number">99.999%</span>
              <span className="stat-label">Oxidiser hydrocarbon destruction</span>
            </div>
          </div>
          <div className="note">
            <ShieldCheck size={23}/>
            <div>
              <p><strong>Technology-class test, not NZP performance.</strong> This independent 1996 test demonstrates the graphite-electrode furnace technology class on waste material. It does not establish NZP-specific throughput, gas composition, yields, integrated gas quality or whole-system availability. Each project requires representative validation.</p>
              <Link className="text-link" to="/knowledge/independent-reports/d263-graphite-electrode-arc-melter-demonstration-phase-2-test-results">Read the Phase 2 test report <MoveUpRight size={15}/></Link>
              <p><strong>Why it matters:</strong> it shows the technology class works on waste. It does not show NZP performance.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section container">
      <SectionHead 
        label="Overarching statement"
        title="Our evidence statement."
        description="A single qualified investor-safe statement describes where the evidence comes from and what remains to be validated."
      />
      <div className="investor-statement">
        <p>"NZP builds on established submerged-arc furnace engineering and commercially available gas-treatment technologies. External research and operating precedents support the underlying waste-conversion functions. NZP's specific integration will be validated through representative operating evidence before quantified performance claims are treated as demonstrated."</p>
      </div>
      <div className="note">
        <ShieldCheck size={23}/>
        <div>
          <h3>How mature is the technology?</h3>
          <p>"Key conversion components and predecessor applications have operated at relevant scale; the current integrated NZP configuration requires project-specific validation."</p>
          <p>No whole-system TRL number is stated. Technology maturity is assessed by subsystem and integrated duty through independent engineering review and representative operating evidence.</p>
        </div>
      </div>
      <div className="diagram-container" style={{marginTop:'3rem'}}>
        <img src="/diagrams/validate-trl-ladder.svg" alt="Standard TRL 1 to 9 scale with what each level shows, the approved maturity wording, and the next step. NZP is not assigned a TRL number." width="1000" height="700" loading="lazy" style={{maxWidth:'100%',height:'auto'}}/>
      </div>
    </section>

    <section id="plant-performance" className="section container split-section">
      <div>
        <Eyebrow>Project-specific proof</Eyebrow>
        <h2>What each project must establish.</h2>
        <p>Component maturity does not settle integrated operability or commercial reliability. The decisive remaining technology proof is sustained NZP conversion, gas treatment and tapping on representative feeds.</p>
        <p>Each project must demonstrate:</p>
        <ul className="checklist-simple">
          <li>Representative conversion campaign with traceable feed characterisation</li>
          <li>Measured H₂/CO/CO₂/CH₄/N₂, tar, contaminants and mass balance</li>
          <li>Residue and product qualification for the actual feed/slag recipe</li>
          <li>Gas-treatment supplier confirmation against measured feed-gas envelope</li>
          <li>Environmental testing through complete plant design and permits</li>
          <li>Durability, availability and operating-cost evidence at relevant scale</li>
        </ul>
        <Link className="text-link" to="/evidence">See the engineering heritage behind NZP<MoveUpRight size={17}/></Link>
      </div>
      <div>
        <Eyebrow>Module scale qualification</Eyebrow>
        <h2>Deliverable throughput confirmed through operation.</h2>
        <p className="fine-print"><strong>Module electrical rating:</strong> 5 MW and 10 MW refer to the module's furnace electrical rating, not the net electricity the plant exports. Net export, after the plant's own electricity use, is established for each project and configuration.</p>
        <p className="large-copy">The 5 MW and 10 MW module concepts target nominal throughputs of about 35 and 70 ktpa; deliverable throughput is confirmed through validated operation.</p>
        <p>Module sizing depends on sustained feed rate, as-received versus dry basis, design operating hours and validated availability. Nominal capacity is a planning target, not a demonstrated annual production figure until representative campaigns establish the operating envelope.</p>
        <div className="note">
          <ShieldCheck size={23}/>
          <p>Scale-up and numbering-up are distinct engineering tasks. Each module size requires validated process and balance-of-plant design. Expansion is assessed when supply, site capacity and demand support it.</p>
        </div>
      </div>
    </section>

    <CTA 
      title="Validation before major commitment."
      description="Use digital modelling, feedstock qualification and staged engineering to test the technical and commercial case before major capital decisions."
      buttonLabel="Start a project screen"
    />
  </>;
}
