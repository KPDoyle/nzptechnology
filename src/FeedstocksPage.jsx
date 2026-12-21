import React from 'react';
import {Link,useParams} from 'react-router-dom';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';
import ChevronRight from 'lucide-react/dist/esm/icons/chevron-right.js';
import Download from 'lucide-react/dist/esm/icons/download.js';
import {feedstocks,feedstockPath,feedstockEnquiry} from './feedstocks.js';
import './feedstocks.css';

function Cards({items}) {
  return <div className="three-grid">{items.map(([title,text])=><article className="simple-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>;
}

export function FeedstocksPage({PageHero,SectionHead,Eyebrow,Button,CTA}) {
  return <>
    <PageHero label="Feedstocks / Start with the material" title={<>Different residuals.<br/>New opportunities for industrial value.</>} description="Explore how NZP approaches residual materials—from municipal and industrial waste to biomass and mineral-rich residues. Find the processing routes, potential products and commercial considerations relevant to your material.">
      <div className="button-row feedstock-actions"><Button to="/start">Discuss your waste stream</Button><a className="text-link" href="/nzp-feedstocks-guide.txt" download><Download size={17}/>Download the feedstock guide</a></div>
    </PageHero>
    <section className="section container">
      <SectionHead label="Find your material" title="A clearer route from material to value." description="Start with the stream you have. Each pathway explains typical materials, the NZP approach, product opportunities and the factors that shape the commercial case."/>
      <div className="catalogue-grid">{feedstocks.map(f=><article className="catalogue-card feedstock-card" key={f.slug}>
        <Eyebrow>{f.slug==='ash-mineral-rich-residues'?'Mineral treatment & recovery':'Carbon-bearing residuals'}</Eyebrow>
        <h2>{f.label}</h2><p>{f.summary}</p>
        <div className="feedstock-examples"><span className="small-label">MATERIALS TO EXPLORE</span><p>{f.examples.map(([title])=>title).join(' · ')}</p></div>
        <Link className="text-link" to={feedstockPath(f)} aria-label={`Explore this feedstock: ${f.label}`}>Explore this feedstock<MoveUpRight size={17}/></Link>
      </article>)}</div>
    </section>
    <section className="value-section"><div className="container">
      <SectionHead label="The value starts with the material" title="Three questions shape the opportunity."/>
      <Cards items={[
        ['What remains after recycling?','Identify the residual stream, its origin and existing uses. Recover useful recyclable material before selecting a conversion feed.'],
        ['What could a customer use?','Connect the material with realistic demand for industrial gas, molecules, power, heat or recovered materials.'],
        ['What makes the economics work?','Compare today’s treatment and transport costs with preparation, energy input, operation and the value of useful products.']
      ]}/>
      <div className="section-tail"><Link className="text-link" to="/economics">Explore the value equation<MoveUpRight size={17}/></Link><Link className="text-link" to="/advisory">Get specialist feedstock advice<MoveUpRight size={17}/></Link></div>
    </div></section>
    <CTA title="Your residual stream is the starting point." description="Tell us what the material is, where it arises and what you would like to achieve. NZP will help define a useful first discussion." buttonLabel="Discuss your feedstock"/>
  </>;
}

export function FeedstockDetail({PageHero,SectionHead,Eyebrow,Button,CTA,NotFound}) {
  const {slug}=useParams();
  const f=feedstocks.find(f=>f.slug===slug);
  if(!f)return <NotFound/>;
  return <>
    <div className="container feedstock-breadcrumb"><Link to="/feedstocks">All feedstocks</Link><ChevronRight size={14}/><span>{f.label}</span></div>
    <PageHero label={f.label} title={f.title} description={f.summary}><Button to={feedstockEnquiry(f)}>{f.discussion}</Button></PageHero>
    <section className="section container">
      <div className="split-section feedstock-overview"><div><Eyebrow>The opportunity</Eyebrow><h2>{f.exampleLabel==='Engineering application'?'Connect treatment with industrial use.':'Start with the material. Understand the opportunity.'}</h2></div><div><p className="large-copy">{f.opportunity}</p></div></div>
      <div className="feedstock-materials"><SectionHead label="Typical materials" title="Recognise your residual stream."/><Cards items={f.examples}/><p className="fine-print">The processing route is selected around the actual material, its composition and the intended product or treatment duty.</p></div>
    </section>
    <section className="value-section"><div className="container">
      <SectionHead label="The NZP approach" title="Connect every part of the route." description={f.approach}/>
      <ol className="feedstock-route" aria-label={`${f.label}: processing pathway`}>{f.steps.map(([title,description],i)=><li key={title}><span className="step-no">0{i+1}</span><h3>{title}</h3><p>{description}</p>{i<f.steps.length-1&&<ChevronRight className="feedstock-route-arrow" aria-hidden="true"/>}</li>)}</ol>
      <p className="fine-print">A project pathway, configured around the feedstock and application.</p>
    </div></section>
    <section className="section container"><SectionHead label="Potential products & outcomes" title="Configure for useful demand."/><Cards items={f.outputs}/></section>
    <section className="value-section"><div className="container"><SectionHead label="The commercial case" title="What drives value for this material?" description="A useful project connects the material, processing costs and a customer for the output. These are the commercial factors that matter for this stream."/><Cards items={f.economics}/><div className="section-tail"><Link className="text-link" to="/economics">Explore project economics<MoveUpRight size={17}/></Link></div></div></section>
    <section className="section container">
      <div className={f.image?'split-section feedstock-case':'feedstock-case'}>
        <div><Eyebrow>{f.exampleLabel}</Eyebrow><h2>{f.exampleTitle}</h2><p>{f.example}</p>{f.research&&<><h3>{f.research.title}</h3><p>{f.research.text}</p><Link className="text-link" to={f.slug==='coal-bearing-residuals'?'/ai-modelling':'/advisory'}>{f.slug==='coal-bearing-residuals'?'Explore modelling & analysis':'Explore our advisory services'}<MoveUpRight size={17}/></Link></>}</div>
        {f.image&&<figure className="feedstock-photo"><img src={`/evidence/${f.image.file}.webp`} alt={f.image.alt} loading="lazy" width="900" height="600"/><figcaption>{f.image.caption}</figcaption></figure>}
      </div>
      {f.evidence.length>0&&<div className="feedstock-evidence"><SectionHead label="Relevant engineering experience" title="Engineering experience applied to your material." description="Explore selected applications from the NZP team’s engineering record, spanning feed preparation, furnace systems, gas treatment and material recovery."/><div className="three-grid">{f.evidence.map(e=><article className="simple-card" key={e.id}><h3>{e.title}</h3><p>{e.text}</p><Link className="text-link" to={`/evidence#${e.id}`}>Explore the engineering record<MoveUpRight size={17}/></Link></article>)}</div></div>}
    </section>
    <section className="value-section"><div className="container"><SectionHead label="Questions about this feedstock" title="A little more detail."/><div className="faq-list">{f.questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
    <section className="section container"><div className="mini-cta"><div><Eyebrow>A useful first discussion</Eyebrow><h2>Bring the information you already have.</h2><p>{f.bring}</p></div><Button to={feedstockEnquiry(f)}>{f.discussion}</Button></div><div className="section-tail"><Link className="text-link" to="/feedstocks">Explore other feedstocks<MoveUpRight size={17}/></Link><Link className="text-link" to="/advisory">Technical & Project Advisory<MoveUpRight size={17}/></Link></div></section>
    <CTA title="Turn a material question into a project discussion." description="NZP can help connect your residual stream with the engineering, commercial assessment and partners needed to move forward." buttonLabel={f.discussion} buttonTo={feedstockEnquiry(f)}/>
  </>;
}
