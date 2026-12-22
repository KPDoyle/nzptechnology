import React from 'react';
import {Link} from 'react-router-dom';
import {advisoryAssignments} from './commercial-content.js';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';

const services = [
  ['Feasibility & project scoping', 'Feedstock assessment, technology selection, site requirements and development planning.'],
  ['Process modelling & engineering', 'Mass and energy balances, configuration studies, equipment interfaces and design reviews.'],
  ['Technical due diligence', 'Evidence assessment, technology reviews and evaluations for developers and investors.'],
  ['Project delivery support', 'Owner’s engineer services, permitting support, procurement reviews and construction oversight.'],
  ['Commissioning & operational improvement', 'Test planning, troubleshooting, operator training and performance assessment.'],
  ['Commercial & management support', 'Cost modelling, project organisation, reporting and operational planning.']
];

export function AdvisoryIntro({Eyebrow, Button}) {
  return <section className="section container">
    <div className="mini-cta">
      <div>
        <Eyebrow>Technical & Project Advisory</Eyebrow>
        <h2>Engineering insight.<br/>Better project decisions.</h2>
        <p>Specialist technical and management advice for plasma gasification, plasma-assisted processing and Waste-to-Value projects—from a focused review to continuing project support.</p>
      </div>
      <Button to="/advisory">Explore our advisory services</Button>
    </div>
  </section>;
}

export default function AdvisoryPage({PageHero, SectionHead, Eyebrow, Button, CTA}) {
  return <>
    <PageHero label="Technical & Project Advisory" title={<>Engineering insight.<br/>Better project decisions.</>} description="NZP provides specialist technical and management advice for plasma gasification, plasma-assisted processing and Waste-to-Value projects.">
      <Button to="/contact?interest=advisory">Discuss your advisory requirements</Button>
    </PageHero>

    <section className="section container split-section">
      <div>
        <Eyebrow>Practical support at every stage</Eyebrow>
        <h2>From the first question.<br/>Through the life of your project.</h2>
        <p>We support waste owners, plant operators, developers, investors and technology partners—from initial feasibility and process selection through engineering, commissioning and operational improvement.</p>
      </div>
      <div>
        <p className="large-copy">Our work combines practical engineering experience with proprietary modelling and analysis to assess feedstocks, compare process configurations, identify performance improvements and strengthen the commercial case.</p>
        <p>Assignments can range from a focused technical review to continuing support throughout project development and operation.</p>
      </div>
    </section>

    <section className="value-section">
      <div className="container">
        <SectionHead label="How we can help" title="The expertise your next decision needs." description="Technical, commercial and management support, scoped around your project, priorities and stage of development."/>
        <div className="three-grid">
          {services.map(([title, description]) => <div className="simple-card" key={title}>
            <h3>{title}</h3><p>{description}</p>
          </div>)}
        </div>
      </div>
    </section>

    <section className="section container split-section">
      <div>
        <Eyebrow>Experience applied to your project</Eyebrow>
        <h2>Practical engineering.<br/>A clear commercial focus.</h2>
        <p>Our team brings decades of combined experience in industrial furnace engineering, plasma processing and project development. We connect the process detail with the decisions that matter: configuration, cost, delivery and operation.</p>
        <Link className="text-link" to="/evidence">Explore our engineering experience<MoveUpRight size={17}/></Link>
      </div>
      <div className="checklist">
        <h3>A scope that works for you.</h3>
        <p>Available as a standalone advisory assignment or alongside an NZP technology project.</p>
        <p>Start with the question you need to answer. We’ll discuss the objectives, available information, deliverables and support required.</p>
        <Link className="text-link" to="/projects">Explore the development process<MoveUpRight size={17}/></Link>
      </div>
    </section>

    <section className="section container"><SectionHead label="Example assignments" title="A clear question. A useful deliverable."/><div className="three-grid">{advisoryAssignments.map(([title,question,deliverable])=><article className="simple-card assignment-card" key={title}><h3>{title}</h3><span className="small-label">THE CUSTOMER QUESTION</span><p>{question}</p><span className="small-label">WHAT YOU RECEIVE</span><p>{deliverable}</p></article>)}</div><p className="guide-link"><Link className="text-link" to="/resources/advisory-guide">Read the advisory guide<MoveUpRight size={17}/></Link></p></section>
    <CTA title="Bring your project questions to NZP." description="Tell us about your project, the decision ahead and where specialist support could help." buttonLabel="Discuss your advisory requirements" buttonTo="/contact?interest=advisory"/>
  </>;
}
