import React from 'react';
import {Link} from 'react-router-dom';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import Download from 'lucide-react/dist/esm/icons/download.js';
import Plus from 'lucide-react/dist/esm/icons/plus.js';
import {sections} from './sections.js';

const pageH2s = {
  'industries': 'Six industries, six starting points.',
  'feedstocks': 'Which residual materials can NZP consider?',
  'products': 'Outputs, from core to exploratory.',
  'licensing': 'Roles in a project.',
  'technology-ip': 'What NZP brings to a project.',
  'ai-modelling': 'Models that show their assumptions.',
  'research': 'Open questions for research partners.',
  'resources': 'Checklists to prepare your project screen.'
};

const pageClosers = {
  'industries': 'Tell us which industry you are in and what you need to assess.',
  'feedstocks': 'Share what you know about the material; unknowns are expected.',
  'products': "Start from the buyer's specification.",
  'licensing': 'Share your role and the project scope you want to explore.',
  'technology-ip': 'Ask about the technology scope.',
  'ai-modelling': 'Bring your project assumptions.',
  'research': 'Propose a study.',
  'resources': 'Download the guide for your starting point.'
};

export default function Expansion({slug}){
 const section=sections.find(s=>s.slug===slug);
 const items=section.items;
 const textGuide = key => `/nzp-${key==='licensing'?'partners':key}-guide.txt`;
 
 return <><section className="page-hero"><div className="container"><div className="eyebrow"><span/>{section.eyebrow}</div><h1>{section.title}</h1><p>{section.description}</p><div className="button-row section-hero-actions"><Link className="button" to="/start">Start a project screen<MoveUpRight size={16}/></Link><a className="text-link" href={textGuide(slug)} download><Download size={17}/>Download the checklist (plain text)</a></div></div></section>
 
 <section className="section container"><div className="section-head"><div><div className="eyebrow"><span/>From opportunity to evidence</div><h2>{pageH2s[slug] || 'Find your starting point.'}</h2></div></div>
 
 <div className="catalogue-grid">{items.map(i=><article className="catalogue-card" key={i.title}><span className="small-label">{String(section.items.indexOf(i)+1).padStart(2,'0')} / {section.label}</span><h2>{i.title}</h2><p>{i.description}</p><details open><summary>What to establish<Plus size={17}/></summary><ul>{i.inputs.map(input=><li key={input}>{input}</li>)}</ul></details><div className="catalogue-links">{i.pdf?<a className="text-link" href={i.pdf} download aria-label={`Download ${i.title} (PDF)`}>Download PDF<Download size={16}/></a>:i.route?<Link className="text-link" to={`/solutions/${i.route}`}>Explore the solution<MoveUpRight size={16}/></Link>:<Link className="text-link" to="/start">{slug==='licensing'?'Start a project screen':'Start a project screen'}<MoveUpRight size={16}/></Link>}</div></article>)}</div>
 
 <div className="note"><p>{section.note}</p></div>
 {slug==='ai-modelling'&&<div className="mini-cta"><div><h2>Test an illustrative scenario.</h2><p>Change treatment income, net energy sales, costs and capital. See the arithmetic update as you change each assumption.</p></div><Link className="button" to="/economics">Open the economics tool<MoveUpRight size={16}/></Link></div>}
 {slug==='technology-ip'&&<div className="mini-cta"><div><h2>Understand the validation pathway.</h2><p>Separate established industrial components, historical experience and project-specific evidence.</p></div><Link className="button" to="/how-we-validate">See how we validate<MoveUpRight size={16}/></Link></div>}
 {slug==='resources'&&<section className="resource-library"><div className="eyebrow"><span/>Download library / Plain-text guides</div><h2>Take the next discussion with you.</h2><div className="resource-grid"><a href="/nzp-project-guide.txt" download className="resource-link"><span>Project Screening Guide<small>Core inputs and validation checklist</small></span><Download size={22}/></a>{sections.filter(s=>s.slug!=='resources').map(s=><a key={s.slug} href={textGuide(s.slug)} download className="resource-link"><span>{s.label}<small>Introductory guide · Plain text</small></span><Download size={22}/></a>)}</div><div className="resource-related"><a className="text-link" href="/guides/nzp-aspen-summary.pdf" download>ASPEN Misty Mountain study summary (PDF)<Download size={16}/></a><Link className="text-link" to="/insights">Read explanatory articles<MoveUpRight size={16}/></Link><Link className="text-link" to="/how-we-validate">Read how we validate<MoveUpRight size={16}/></Link></div></section>}
 </section><section className="cta"><div className="container"><div><div className="eyebrow"><span/>Bring your starting point</div><h2>{pageClosers[slug] || 'Share your project starting point.'}</h2><p></p></div><Link className="button" to="/start">Start a project screen<MoveUpRight size={16}/></Link></div></section></>;
}
