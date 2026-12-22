import React, {useMemo} from 'react';
import {Link, NavLink, useParams, useSearchParams} from 'react-router-dom';
import FileText from 'lucide-react/dist/esm/icons/file-text.js';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import {CONTACT_EMAIL} from './constants.js';
import {cataloguePath, chartPath, photoPath, documentPath, documentFormat, priorities, searchIndex, matchesQuery} from './library-search.js';
import './library.css';

export function LibraryHeader({title, description}) {
  return <>
    <section className="page-hero"><div className="container">
      <div className="eyebrow"><span/>Knowledge</div>
      <h1>{title}</h1><p>{description}</p>
    </div></section>
    <nav className="library-tabs" aria-label="Knowledge collections"><div className="container">
      <NavLink to={cataloguePath} end>Reports & white papers</NavLink>
      <NavLink to={chartPath}>Charts & graphs</NavLink>
      <NavLink to={photoPath}>Photographs</NavLink>
    </div></nav>
  </>;
}

export function Filter({label,value,onChange,options,all}) {
  return <label className="field library-filter">
    <span>{label}</span><select value={value} onChange={event=>onChange(event.target.value)}>
      <option value="">{all}</option>
      {options.map(option=>{
        const [key,text]=Array.isArray(option)?option:[option,option];
        return <option key={key} value={key}>{text}</option>;
      })}
    </select>
  </label>;
}

function Priority({doc}) {
  return <span className="reading-priority"><span aria-hidden="true">{'★'.repeat(doc.priority)}</span> {priorities[doc.priority]}{doc.coreRank && ` · #${doc.coreRank}`}</span>;
}

function accessLabel(doc) {
  if (doc.access === 'download' && doc.pdfFile) return 'Download PDF';
  if (doc.externalUrl) return doc.externalLabel || 'View at publisher';
  if (doc.access === 'request') return 'Request a copy';
  return 'Summary only';
}

function AccessLinks({doc}) {
  const request = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Report request — ' + doc.title);
  return <div className="button-row library-actions">
    {doc.access === 'download' && doc.pdfFile && <a className="button" href={'/library/pdfs/'+doc.pdfFile} download>Download PDF</a>}
    {doc.externalUrl && <a className="button" href={doc.externalUrl} target="_blank" rel="noreferrer">{accessLabel(doc)} <MoveUpRight size={15}/></a>}
    {doc.archiveUrl && <a className="button" href={doc.archiveUrl} target="_blank" rel="noreferrer">Open report in SharePoint (sign-in required) <MoveUpRight size={15}/></a>}
    {doc.access === 'request' && <a className="button secondary" href={request}>Request a copy</a>}
    {doc.evidencePath && <Link className="text-link" to={doc.evidencePath}>Read the project evidence <MoveUpRight size={15}/></Link>}
  </div>;
}

const readingPaths={
 waste:{label:'Waste owners',description:'Material supply, waste conversion and resource recovery.',ids:['D133','D136','D076','D254','D267']},
 industry:{label:'Industrial buyers',description:'Gas specifications, product routes and industrial integration.',ids:['D019','D022','D037','D064','D068']},
 developers:{label:'Project developers',description:'Modular configuration, engineering and commercial assessment.',ids:['D061','D141','D032','D107']},
 technical:{label:'Technical partners',description:'Start with the core engineering and project records.',ids:[]}
};
export function LibraryPage({libraryData}) {
  const [params,setParams]=useSearchParams();
  const get=key=>params.get(key)||'';
  function set(key,value) {
    const next = new URLSearchParams(params);
    if(value) next.set(key,value); else next.delete(key);
    setParams(next,{replace:true,preventScrollReset:true});
  }
  const docs=libraryData.documents;
  const records=useMemo(()=>docs.map(doc=>({doc,format:documentFormat(doc),index:searchIndex(doc)})),[docs]);
  const types=useMemo(()=>[...new Set(records.map(row=>row.format))].sort(),[records]);
  const years=useMemo(()=>[...new Set(docs.map(d=>d.year).filter(Boolean))].sort((a,b)=>b-a),[docs]);
  const query=get('q'), topic=get('topic'), type=get('type'), year=get('year'), priority=get('priority'),reading=get('reading');
  const readingPath=readingPaths[reading];
  const results=useMemo(()=>records.filter(({doc,format,index})=>
    (!readingPath||(reading==='technical'?doc.priority===3:readingPath.ids.includes(doc.id))) && matchesQuery(index,query) && (!topic||doc.category===topic) && (!type||format===type)
    && (!year||String(doc.year)===year) && (!priority||String(doc.priority)===priority)
  ).sort(({doc: a}, {doc: b}) =>
    b.priority - a.priority ||
    (a.coreRank ?? Number.MAX_SAFE_INTEGER) - (b.coreRank ?? Number.MAX_SAFE_INTEGER) ||
    a.title.localeCompare(b.title, 'en')
  ),[records,query,topic,type,year,priority,reading]);
  const active=Boolean(query||topic||type||year||priority||reading);
  return <>
    <LibraryHeader title="Independent Reports and White Papers" description="Browse project records, independent studies and technical references on waste conversion, industrial gases and resource recovery."/>
    <section className="section container library-body">
      <div className="reading-paths"><h2>Find the reading that fits your role.</h2><div className="button-row">{Object.entries(readingPaths).map(([key,p])=><Link className="text-link" to={cataloguePath+'?reading='+key} key={key}>{p.label}<MoveUpRight size={15}/></Link>)}</div>{readingPath&&<p>{readingPath.description}</p>}</div><div className="library-filters">
        <label className="field library-filter library-query"><span>Search library</span>
          <input type="search" placeholder="Title, author, project, report number or keyword" value={query} onChange={e=>set('q',e.target.value)}/>
        </label>
        <Filter label="Subject" value={topic} onChange={v=>set('topic',v)} options={libraryData.categories.map(c=>c.name)} all="All subjects"/>
        <Filter label="Document type" value={type} onChange={v=>set('type',v)} options={types} all="All document types"/>
        <Filter label="Year" value={year} onChange={v=>set('year',v)} options={years} all="All years"/>
        <Filter label="Reading priority" value={priority} onChange={v=>set('priority',v)} options={['3','2','1'].map(n=>[n,priorities[n]])} all="All priorities"/>
      </div>
      <div className="library-results"><strong aria-live="polite">{results.length} of {docs.length} documents</strong>
        {active&&<button type="button" onClick={()=>setParams({},{replace:true})}>Clear filters</button>}
      </div>
      <p className="library-priority-key">Start with the <Link to={cataloguePath+'?priority=3'}>top 10 Core documents</Link>, listed in recommended reading order. Supporting studies explore individual topics. Background reading covers the wider industry.</p>
      {results.length===0&&<div className="catalogue-empty"><h2>No matching documents</h2><p>Try a surname, project name or a broader filter.</p></div>}
      <div className="catalogue-grid research-cards">{results.map(({doc})=>
        <article key={doc.id} className="catalogue-card research-card">
          <div className="library-card-meta"><Priority doc={doc}/><span>{doc.yearLabel}</span></div>
          <div className="library-card-heading">
            {doc.cover && <img loading="lazy" width="54" height="72" src={'/library/covers/'+doc.cover} alt=""/>}
            <div><span className="small-label">{doc.type}{doc.affiliation==='nzp-team'&&' · NZP team-authored'}</span>
              <h2><Link to={documentPath(doc)}>{doc.title}</Link></h2></div>
          </div>
          <p className="library-byline">{doc.authors?.join(', ')||doc.organisation}{doc.reportNumber&&' · '+doc.reportNumber}</p>
          <p>{doc.summary}</p>
          <details><summary>Key findings</summary><p>{doc.keyFindings}</p></details>
          <div className="library-card-foot"><Link className="text-link" to={documentPath(doc)}>View record <MoveUpRight size={15}/></Link>
            <span>{doc.archiveUrl?'Full report via SharePoint':accessLabel(doc)}</span></div>
        </article>)}</div>
      <p className="library-footnote">Publication and attribution details appear on each record. Modelled results and historical demonstrations are identified in their project context.</p>
    </section>
  </>;
}

export function DocumentDetail({libraryData}) {
  const {slug}=useParams();
  const doc=libraryData.documents.find(d=>documentPath(d)===cataloguePath+'/'+slug);
  if(!doc)return <section className="section container"><h1>Document not found</h1><Link to={cataloguePath}>Return to reports</Link></section>;
  return <>
    <LibraryHeader title={doc.title} description={[doc.organisation,doc.yearLabel,doc.reportNumber].filter(Boolean).join(' · ')}/>
    <section className="section container research-detail">
      <aside>
        <Priority doc={doc}/>
        {doc.cover&&doc.id!=='D184'&&<img className="library-detail-cover" src={'/library/covers/'+doc.cover} alt={doc.title+' cover'}/>}
        <dl>{[['Document type',doc.type],['Subject',doc.category],['Authors',doc.authors?.join(', ')],['Report number',doc.reportNumber],['Year',doc.yearLabel]].filter(([,v])=>v).map(([name,v])=><div key={name}><dt>{name}</dt><dd>{v}</dd></div>)}</dl>
      </aside>
      <div className="library-detail-copy">
        <h2>Summary</h2><p>{doc.summary}</p>
        <AccessLinks doc={doc}/>
        <h2>Key findings</h2><p>{doc.keyFindings}</p>
        {doc.relevance&&<p className="library-byline">{doc.relevance}</p>}
        {doc.figures?.length>0&&<><h2>Figures</h2>{doc.figures.map(fig=><figure key={fig.filename}>
          <a href={'/library/figures/'+fig.filename} target="_blank" rel="noreferrer" aria-label={'Enlarge figure: '+fig.caption}><img src={'/library/figures/'+fig.filename} alt={fig.caption} loading="lazy"/></a><figcaption>{fig.caption}</figcaption>
        </figure>)}</>}
        <div className="note"><FileText/><div><h3>Attribution</h3><p>{doc.attribution}</p></div></div>
        <Link className="text-link" to={cataloguePath}>Return to reports <MoveUpRight size={15}/></Link>
      </div>
    </section>
  </>;
}
