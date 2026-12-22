import React from 'react';
import {hydrateRoot,createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx';
import './styles.css';
const root=document.getElementById('root');
const app=<BrowserRouter><App/></BrowserRouter>;
// The static catalogue is rendered without filters. Shared searches must start
// with their own results instead of hydrating the unfiltered document list.
const search = new URLSearchParams(window.location.search);
const isFilteredCatalogue = window.location.pathname.replace(/\/$/, '') === '/knowledge/independent-reports'
  && ['q','topic','type','year','priority','reading'].some(key => search.has(key));
const isContextualEnquiry=['/contact','/start'].includes(window.location.pathname.replace(/\/$/,'')) && ['interest','feedstock','product','industry'].some(key=>search.has(key));
if (root.hasChildNodes() && !isFilteredCatalogue && !isContextualEnquiry) {
  hydrateRoot(root,app);
} else {
  createRoot(root).render(app);
}
