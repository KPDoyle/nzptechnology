import React from 'react';
import {renderToString} from 'react-dom/server';
import {StaticRouter} from 'react-router-dom';
import App from './App.jsx';
import {documentPath,chartPath,photoPath} from './library-search.js';
import {sections} from './sections.js';
import {feedstocks,feedstockPath} from './feedstocks.js';
import {products,industries,marketPath} from './market-content.js';
import {commercialPages} from './commercial-content.js';
import {resourceGuides} from './resource-guides.js';
import {solutions,insights} from './content.js';
import libraryData from '../public/library/library.json';

export function render(route) {
  return renderToString(<StaticRouter location={route}><App/></StaticRouter>);
}

function buildRoutes() {
  const routes = [];
  
  sections.forEach(s => {
    const description=commercialPages[s.slug]?.summary || (s.slug==='products'?'Explore NZP product routes for syngas, hydrogen, carbon monoxide, useful energy, fuels, chemicals and recovered materials.':s.slug==='industries'?'Explore Waste-to-Value applications for steel, glass, chemicals, fuels, waste management and industrial developers.':s.slug==='resources'?'Read and download NZP guides to the company, technology, products, licensing, project development and advisory services.':s.description);
    routes.push(['/' + s.slug, s.label, description]);
  });
  
  products.forEach(p=>routes.push([marketPath('products',p),p.label,p.summary]));
  industries.forEach(p=>routes.push([marketPath('industries',p),p.label,p.summary]));
  resourceGuides.forEach(g=>routes.push(['/resources/'+g.id,g.title,g.description]));
  routes.push(['/contact','Talk to NZP','Contact NZP about a residual stream, product requirement, site, advisory assignment or technology partnership.']);
  feedstocks.forEach(f => routes.push([feedstockPath(f), f.label, f.summary]));

  routes.push(['/', 'Reimagining waste. Creating industrial value.', 'Reimagining residual waste through ultra-high temperature plasma technology, local resource recovery and pathways to useful energy and industrial molecules.']);
  routes.push(['/solutions', 'Solutions | Net Zero Platforms', 'Start from what you need: waste, energy, molecules or a site. Explore waste recovery, local power and heat, hydrogen, CO, fuels, chemicals and industrial cluster projects.']);
  
  solutions.forEach(s => {
    routes.push(['/solutions/' + s.slug, s.label, s.short]);
  });
  
  routes.push(['/platform', 'The NZP platform | Net Zero Platforms', 'A configurable modular Waste-to-Value platform for local and regional deployment using ultra-high temperature plasma technology, gas cleaning and output configuration.']);
  routes.push(['/projects', 'Project development | Net Zero Platforms', 'How a project moves from first screen to operation. Screen, model, validate, develop and deploy a practical Waste-to-Value project.']);
  routes.push(['/advisory', 'Technical & Project Advisory', 'Specialist technical and management advice for plasma gasification, plasma-assisted processing and Waste-to-Value projects, from feasibility and modelling through commissioning and operational improvement.']);
  routes.push(['/evidence', 'Engineering heritage & evidence', 'Explore NZP engineering heritage, original project photographs, independent industrial examples, resource recovery and historical process modelling.']);
  routes.push(['/how-we-validate', 'How we validate', 'NZP engineering approach: industrial foundations, process modelling and a coordinated programme around material, product and customer requirements.']);
  routes.push(['/about', 'About Net Zero Platforms', 'Net Zero Platforms Europe Ltd develops modular Waste-to-Value projects. Technology know-how and commercial experience for Waste-to-Value project development.']);
  routes.push(['/economics', 'Technology Economics & Applications | Net Zero Platforms', 'Beyond Waste-to-Energy. Unlocking the Economics of Waste-to-Value. A modular industrial technology platform designed to transform difficult-to-recycle waste into valuable industrial gases, chemical feedstocks, sustainable fuels and energy.']);
  routes.push(['/insights', 'NZP Insights', 'Practical explanations of syngas, feedstock, carbon boundaries and industrial integration.']);
  
  insights.forEach(a => {
    routes.push(['/insights/' + a.slug, a.title, a.intro]);
  });
  
  routes.push(['/knowledge/independent-reports', 'Independent Reports and White Papers', 'A curated library of third-party and team-authored research on waste conversion, hydrogen and resource recovery. Inclusion is not an endorsement of NZP and does not show NZP performance.']);
  
  routes.push([chartPath, 'Charts & graphs', 'Browse technical charts, diagrams and patent drawings, with links to full-size figures and source records.']);
  routes.push([photoPath, 'Project & equipment photographs', 'Find engineering archive photographs by project and equipment type.']);
  libraryData.documents.forEach(d => {
    routes.push([
      documentPath(d),
      d.title,
      d.summary
    ]);
  });
  
  routes.push(['/start', 'Start a project screen | Net Zero Platforms', 'Tell us about your waste stream, site or product requirement for an initial assessment.']);
  routes.push(['/faq', 'Questions & answers | Net Zero Platforms', 'Answers to the questions we hear first. Common questions about feedstock, maturity, products and project development.']);
  routes.push(['/privacy', 'Privacy & cookies | Net Zero Platforms', 'How we handle your information. No advertising trackers or optional analytics cookies.']);
  
  return routes;
}

export const routes = buildRoutes();
