import React from 'react';
import {renderToString} from 'react-dom/server';
import {StaticRouter} from 'react-router-dom';
import App from './App.jsx';
import {sections} from './sections.js';
import {solutions,insights} from './content.js';
import libraryData from '../public/library/library.json';

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function render(route) {
  return renderToString(<StaticRouter location={route}><App/></StaticRouter>);
}

function buildRoutes() {
  const routes = [];
  
  sections.forEach(s => {
    routes.push(['/' + s.slug, s.label, s.description]);
  });
  
  routes.push(['/', 'Reimagining waste. Creating industrial value.', 'Reimagining residual waste through ultra-high temperature plasma technology, local resource recovery and pathways to useful energy and industrial molecules.']);
  routes.push(['/solutions', 'Solutions', 'Explore waste recovery, firm energy, hydrogen, CO, fuels, chemicals and industrial cluster projects.']);
  
  solutions.forEach(s => {
    routes.push(['/solutions/' + s.slug, s.label, s.short]);
  });
  
  routes.push(['/platform', 'The NZP platform', 'Ultra-high temperature plasma technology, gas cleaning, output configuration and project modelling.']);
  routes.push(['/projects', 'Project development', 'Screen, model, validate, develop and deploy a practical Waste-to-Value project.']);
  routes.push(['/evidence', 'Engineering heritage & evidence', 'Explore NZP engineering heritage, original project photographs, independent industrial examples, resource recovery and historical process modelling.']);
  routes.push(['/how-we-validate', 'How we validate', 'Technology-class evidence, INEL/USBM 1996 test data, and what each project must prove through representative validation.']);
  routes.push(['/about', 'About NZP', 'Technology know-how and commercial experience for Waste-to-Value project development.']);
  routes.push(['/economics', 'Project economics', 'Explore the effect of editable treatment, energy, operating cost and capital assumptions.']);
  routes.push(['/insights', 'NZP Insights', 'Practical explanations of syngas, feedstock, carbon boundaries and industrial integration.']);
  
  insights.forEach(a => {
    routes.push(['/insights/' + a.slug, a.title, a.intro]);
  });
  
  routes.push(['/knowledge/independent-reports', 'Independent Reports and White Papers', 'A curated library of third-party and team-authored research on waste conversion, hydrogen and resource recovery. Inclusion is not an endorsement of NZP and does not show NZP performance.']);
  
  libraryData.documents.forEach(d => {
    routes.push([
      '/knowledge/independent-reports/' + d.id.toLowerCase() + '-' + slugify(d.title),
      d.title,
      d.summary
    ]);
  });
  
  routes.push(['/start', 'Start a project', 'Share feedstock, site and output requirements with NZP for an initial project discussion.']);
  routes.push(['/faq', 'Questions & answers', 'Answers about feedstock suitability, gasification, products and project validation.']);
  routes.push(['/privacy', 'Privacy & cookies', 'How Net Zero Platforms handles project enquiry information, attachments and site browsing. No advertising trackers or optional analytics cookies.']);
  
  return routes;
}

export const routes = buildRoutes();
