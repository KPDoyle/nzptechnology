import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import {LibraryHeader, Filter} from './IndependentReports.jsx';
import {projectCases} from './project-cases.js';
import {cataloguePath, documentPath, matchesQuery, normalise} from './library-search.js';

const photoSubjects = {
  'ohio-reactor':'Furnaces & reactors',
  'huntsville-gasifier':'Furnaces & reactors',
  'taipei-torch':'Plasma torches',
  'shanghai-plant':'Plant installations',
  'korea-testing':'Testing & commissioning',
  'mti-construction':'Furnaces & reactors',
  'korea-arrival':'Equipment delivery',
  'misty-mountain-site':'Project sites'
};
const photos = projectCases.flatMap(project=>[project.image,...(project.gallery||[])].filter(Boolean).map(photo=>({
  ...photo, project:project.title, projectId:project.id, subject:photoSubjects[photo.file]||'Project equipment'
})));
const unique = values => [...new Set(values)].sort();

export function PhotoGallery() {
  const [project,setProject]=useState('');
  const [subject,setSubject]=useState('');
  const shown=photos.filter(photo=>(!project||photo.project===project)&&(!subject||photo.subject===subject));
  return <>
    <LibraryHeader title="Project & equipment photographs" description="Explore the original project photographs and follow each image back to its engineering record."/>
    <section className="section container library-body">
      <div className="gallery-filters">
        <Filter label="Project" value={project} onChange={setProject} options={unique(photos.map(p=>p.project))} all="All projects"/>
        <Filter label="Equipment or subject" value={subject} onChange={setSubject} options={unique(photos.map(p=>p.subject))} all="All equipment & subjects"/>
      </div>
      <div className="library-results"><strong aria-live="polite">{shown.length} of {photos.length} photographs</strong>
        {(project||subject)&&<button onClick={()=>{setProject('');setSubject('')}}>Clear filters</button>}
      </div>
      {!shown.length&&<p>No photographs match this combination. Choose another project or equipment type.</p>}
      <div className="media-grid">{shown.map(photo=><figure key={photo.file} className="media-card">
        <a href={'/evidence/'+photo.file+'.webp'} className="media-image project-photo" target="_blank" rel="noreferrer" aria-label={'Enlarge photograph: '+photo.alt}><img src={'/evidence/'+photo.file+'.webp'} alt={photo.alt} loading="lazy"/><span>Enlarge <MoveUpRight size={14}/></span></a>
        <figcaption><span className="small-label">{photo.subject}</span><h2>{photo.project}</h2><p>{photo.caption}</p>
          <Link className="text-link" to={'/evidence#'+photo.projectId}>Project record <MoveUpRight size={14}/></Link></figcaption>
      </figure>)}</div>
    </section>
  </>;
}

// Covers and marketing illustrations stay with their source documents.
const figureSets = {
  D024:'Charts',D034:'Process diagrams',D045:'Process diagrams',D047:'Process diagrams',
  D063:'Process diagrams',D129:'Process diagrams',D136:'Charts',D142:'Maps',D195:'Patent drawings'
};

export function ChartGallery({libraryData}) {
  const [kind,setKind]=useState('');
  const [query,setQuery]=useState('');
  const equilibrium=libraryData.documents.find(d=>d.id==='D184');
  const entries=[{doc:equilibrium,kind:'Charts',caption:equilibrium.summary,external:true},
    ...libraryData.documents.flatMap(doc=>(figureSets[doc.id]?doc.figures:[]).map(fig=>({
      doc,kind:figureSets[doc.id],caption:fig.caption,src:'/library/figures/'+fig.filename
    })))];
  const shown=entries.filter(entry=>(!kind||kind===entry.kind)&&matchesQuery(normalise([entry.doc.title,entry.doc.organisation,entry.caption,entry.kind,...(entry.doc.keywords||[])].join(' ')),query));
  return <>
    <LibraryHeader title="Charts & graphs" description="Explore research figures, process diagrams and patent drawings. Open a figure at full size or follow it to the source document."/>
    <section className="section container library-body">
      <div className="gallery-filters">
        <label className="field library-filter"><span>Search figures</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Title, subject or source"/></label>
        <Filter label="Figure type" value={kind} onChange={setKind} options={unique(entries.map(x=>x.kind))} all="All figures"/>
      </div>
      <div className="library-results"><strong aria-live="polite">{shown.length} of {entries.length} figures</strong>
        {(kind||query)&&<button onClick={()=>{setKind('');setQuery('')}}>Clear filters</button>}
        <Link className="text-link" to={cataloguePath+'?type=Charts+%26+graphs'}>Chart records <MoveUpRight size={14}/></Link>
      </div>
      {!shown.length&&<p>No matching figures. Try another term or figure type.</p>}
      <div className="media-grid">{shown.map(({doc,kind,caption,src,external})=><figure key={src||doc.id} className={'media-card'+(external?' source-figure':'')}>
        {!external&&<a href={src} className="media-image" target="_blank" rel="noreferrer" aria-label={'Enlarge figure: '+caption}><img src={src} alt={caption} loading="lazy"/><span>Enlarge <MoveUpRight size={14}/></span></a>}
        <figcaption><span className="small-label">{kind}</span>
          <h2>{external?'Mole fraction vs temperature':doc.title}</h2><p>{caption}</p>
          {external&&<><p>Figure 3.8 · University of Sheffield · printed page 54</p><a className="button" href={doc.externalUrl} target="_blank" rel="noreferrer">Open full-size chart <MoveUpRight size={15}/></a></>}
          <Link className="text-link" to={documentPath(doc)}>Source record <MoveUpRight size={14}/></Link>
        </figcaption>
      </figure>)}</div>
    </section>
  </>;
}
