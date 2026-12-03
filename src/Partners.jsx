import React from 'react';
import {Link} from 'react-router-dom';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import ExternalLink from 'lucide-react/dist/esm/icons/external-link.js';

function PageHero({label,title,description}){return <section className="page-hero"><div className="container"><div className="eyebrow"><span/>{label}</div><h1>{title}</h1><p>{description}</p></div></section>}
function Eyebrow({children}){return <div className="eyebrow"><span/>{children}</div>}
function SectionHead({label,title,description}){return <div className="section-head"><div><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>{description&&<p>{description}</p>}</div>}

const partnerGroups = [
  {
    sectionTitle: 'Gas treatment & core equipment',
    sectionLabel: '01 / Foundation technology',
    partners: [
      {
        slug: 'redecam',
        name: 'Redecam Group S.p.A.',
        country: 'Italy',
        description: 'Italian engineering group specialising in air pollution control, flue-gas treatment and waste-heat recovery for heavy industry, including steel and waste-to-energy plants.',
        website: 'https://www.redecam.com/',
        logo: '/partners/redecam.png',
        darkBg: true
      },
      {
        slug: 'metix',
        name: 'Metix (Pty) Ltd',
        country: 'South Africa',
        description: 'Specialist designer and supplier of submerged arc furnaces and complete pyrometallurgical plants. Part of SMS group and its centre of competence for SAF technology.',
        website: 'https://www.metix.co.za/',
        logo: '/partners/metix.png',
        darkBg: false
      },
      {
        slug: 'sms-group',
        name: 'SMS group GmbH',
        country: 'Germany',
        description: 'Global plant-engineering company serving metals and process industries worldwide. Supplies submerged arc furnaces through Metix and offers Viridis Carbon process-emissions monitoring.',
        website: 'https://www.sms-group.com/',
        logo: '/partners/sms-group.svg',
        darkBg: false
      },
      {
        slug: 'whiting',
        name: 'Whiting Equipment Canada, Inc.',
        country: 'Canada',
        description: 'Designer and builder of metallurgical furnaces and melt-shop equipment for over a century, including electric arc and Hydro-Arc furnaces.',
        website: 'https://www.whiting.ca/',
        logo: '/partners/whiting.png',
        darkBg: false
      }
    ]
  },
  {
    sectionTitle: 'Engineering & delivery',
    sectionLabel: '02 / Project execution',
    partners: [
      {
        slug: 'gc-top-technologies',
        name: 'GC Top Technologies (Pty) Ltd',
        country: 'South Africa',
        description: 'Johannesburg firm that introduces advanced process and environmental equipment to industrial customers and supports engineering studies around that equipment.',
        website: 'https://gc-toptechnologies.com/',
        logo: '/partners/gc-top-technologies.png',
        darkBg: false
      },
      {
        slug: 'wood',
        name: 'Wood',
        country: 'United Kingdom / Global',
        description: 'Global engineering and consulting group working across energy and materials projects from early studies through to delivery and operations. Now part of Sidara.',
        website: 'https://www.woodgroup.com/',
        logo: '/partners/wood.svg',
        darkBg: false
      }
    ]
  },
  {
    sectionTitle: 'Downstream conversion',
    sectionLabel: '03 / Synthesis & applications',
    partners: [
      {
        slug: 'velocys',
        name: 'Velocys Technologies Ltd',
        country: 'United Kingdom',
        description: 'UK technology company that licenses microchannel Fischer-Tropsch processes for making sustainable aviation fuel and other synthetic fuels from syngas.',
        website: 'https://velocys.com/',
        logo: '/partners/velocys.png',
        darkBg: true
      },
      {
        slug: 'talusag',
        name: 'TalusAg',
        country: 'United States',
        description: 'Part of Talus Renewables, builds modular plants that produce green ammonia on site from air, water and electricity.',
        website: 'https://www.talusag.com/',
        logo: '/partners/talusag.svg',
        darkBg: false
      }
    ]
  }
];

export default function Partners(){
  return <>
    <PageHero 
      label="Partners & delivery ecosystem" 
      title={<>An ecosystem of established industrial technology partners.</>}
      description="NZP lists established industrial technology and engineering organisations across Europe, the UK, North America and Southern Africa that are relevant to delivering projects using ultra-high temperature plasma technology. Partners are named once agreements allow."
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
          <div className={`partner-cards ${group.partners.length === 2 ? 'two-col' : group.partners.length === 3 ? 'three-col' : 'four-col'}`}>
            {group.partners.map((partner) => {
              return (
                <div className="partner-card" key={partner.slug}>
                  <div className={`partner-logo-tile ${partner.darkBg ? 'dark-bg' : ''}`}>
                    <img src={partner.logo} alt={`${partner.name} logo`} />
                  </div>
                  <div className="partner-info">
                    <h4>{partner.name}</h4>
                    <span className="partner-country">{partner.country}</span>
                    <p>{partner.description}</p>
                    <a href={partner.website} target="_blank" rel="noopener noreferrer" className="partner-link">
                      Visit website<ExternalLink size={16}/>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      
      <p className="fine-print">Logos and trademarks belong to their respective owners.</p>
    </section>

    <section className="cta">
      <div className="container">
        <div>
          <Eyebrow>Partner with NZP</Eyebrow>
          <h2>Bring complementary technology or capability.</h2>
          <p>NZP is building an ecosystem of industrial technology partners, equipment suppliers, engineering firms and project developers. If you have complementary technology or capability relevant to Waste-to-Value projects, let's discuss the opportunity.</p>
        </div>
        <Link className="button" to="/start">Start a project screen<MoveUpRight size={16}/></Link>
      </div>
    </section>
  </>;
}
