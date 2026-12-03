import React from 'react';
import {Link} from 'react-router-dom';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import Factory from 'lucide-react/dist/esm/icons/factory.js';
import Zap from 'lucide-react/dist/esm/icons/zap.js';
import Building2 from 'lucide-react/dist/esm/icons/building-2.js';
import Users from 'lucide-react/dist/esm/icons/users.js';
import FlaskConical from 'lucide-react/dist/esm/icons/flask-conical.js';
import Boxes from 'lucide-react/dist/esm/icons/boxes.js';
import Fuel from 'lucide-react/dist/esm/icons/fuel.js';
import Activity from 'lucide-react/dist/esm/icons/activity.js';

function PageHero({label,title,description}){return <section className="page-hero"><div className="container"><div className="eyebrow"><span/>{label}</div><h1>{title}</h1><p>{description}</p></div></section>}
function Eyebrow({children}){return <div className="eyebrow"><span/>{children}</div>}
function SectionHead({label,title,description}){return <div className="section-head"><div><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>{description&&<p>{description}</p>}</div>}

const partnerGroups = [
  {
    sectionTitle: 'Core process equipment',
    sectionLabel: '01 / Foundation technology',
    partners: [
      {
        icon: Boxes,
        title: 'Gas cleaning & auxiliary equipment',
        description: 'European specialist in off-gas treatment and auxiliary systems around the furnace.',
        region: 'Europe'
      },
      {
        icon: Factory,
        title: 'Furnace / arc furnace OEM',
        description: 'Established submerged-arc furnace manufacturer, part of a global metals-engineering group.',
        region: 'Southern Africa'
      },
      {
        icon: Zap,
        title: 'Furnace & heavy equipment supply',
        description: 'North American industrial equipment manufacturer.',
        region: 'North America'
      }
    ]
  },
  {
    sectionTitle: 'Engineering & delivery',
    sectionLabel: '02 / Project execution',
    partners: [
      {
        icon: Building2,
        title: 'Engineering, design & consulting',
        description: 'Engineering consultancy supporting design and connecting NZP with equipment suppliers.',
        region: 'Southern Africa'
      },
      {
        icon: Users,
        title: 'Global engineering & project delivery',
        description: 'International engineering consultancy supporting project delivery.',
        region: 'Australia / Global'
      }
    ]
  },
  {
    sectionTitle: 'Downstream conversion',
    sectionLabel: '03 / Synthesis & applications',
    partners: [
      {
        icon: Fuel,
        title: 'Fuels synthesis (Fischer-Tropsch / SAF)',
        description: 'UK technology licensor for converting syngas to sustainable fuels.',
        region: 'United Kingdom'
      },
      {
        icon: FlaskConical,
        title: 'Complementary modular syngas technology',
        description: 'UK modular syngas developer.',
        region: 'United Kingdom'
      },
      {
        icon: Boxes,
        title: 'Downstream green ammonia',
        description: 'Modular ammonia production technology.',
        region: 'North America'
      },
      {
        icon: Activity,
        title: 'Process monitoring & emissions measurement',
        description: 'Syngas and emissions monitoring systems.',
        region: 'Global'
      }
    ]
  }
];

export default function Partners(){
  return <>
    <PageHero 
      label="Partners & delivery ecosystem" 
      title={<>An ecosystem of established industrial technology partners.</>}
      description="NZP works with an ecosystem of established industrial technology and engineering partners across Europe, the UK, North America, Southern Africa and Australia to deliver its modular plasma platform. Partners are named once agreements allow."
    />
    
    <section className="section container">
      <SectionHead 
        label="Integrated project delivery" 
        title={<>Core technology.<br/>Specialist integration.<br/>Defined roles.</>}
        description="Each project requires conversion technology, gas processing, engineering and downstream equipment. NZP identifies the relevant organisations and interfaces for each opportunity."
      />
      
      {partnerGroups.map((group, groupIdx) => (
        <div key={group.sectionTitle} className="partner-group">
          <div className="partner-group-head">
            <Eyebrow>{group.sectionLabel}</Eyebrow>
            <h3>{group.sectionTitle}</h3>
          </div>
          <div className="three-grid partner-cards">
            {group.partners.map((partner, idx) => {
              const Icon = partner.icon;
              return (
                <div className="partner-card" key={idx}>
                  <div className="partner-icon">
                    <Icon size={28} strokeWidth={1.4}/>
                  </div>
                  <h4>{partner.title}</h4>
                  <p>{partner.description}</p>
                  <span className="partner-region">{partner.region}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      
      <div className="note">
        <p>Partner roles and contractual status are project-specific. The partner categories shown do not imply a relationship with any named supplier. Partners are named once agreements allow.</p>
      </div>
    </section>

    <section className="cta">
      <div className="container">
        <div>
          <Eyebrow>Partner with NZP</Eyebrow>
          <h2>Bring complementary technology or capability.</h2>
          <p>NZP is building an ecosystem of industrial technology partners, equipment suppliers, engineering firms and project developers. If you have complementary technology or capability relevant to Waste-to-Value projects, let's discuss the opportunity.</p>
        </div>
        <Link className="button" to="/start">Start a discussion<MoveUpRight size={16}/></Link>
      </div>
    </section>
  </>;
}
