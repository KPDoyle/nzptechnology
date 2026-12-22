import React,{useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {products,industries} from './market-content.js';
import {CONTACT_EMAIL} from './constants.js';
const requirements=[['general','An introductory conversation'],['advisory','Technical & Project Advisory'],['modelling','Modelling & analysis'],['licensing','Technology & licensing'],['research','Research collaboration'],['waste-resource-recovery','Waste & resource recovery'],['power-heat','Power & heat'],['hydrogen-co','Industrial molecules'],['fuels-chemicals','Fuels & chemicals'],['industrial-clusters','Industrial site or cluster'],['regional-energy','Regional resources']];
export default function ContactPage({PageHero}){
 const[params]=useSearchParams();const product=products.find(p=>p.slug===params.get('product'));const industry=industries.find(p=>p.slug===params.get('industry'));const context=product?.label||industry?.label||'';
 const[status,setStatus]=useState('idle');const[error,setError]=useState('');
 async function submit(e){e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;setStatus('sending');setError('');const data=new FormData(form);data.set('subject','NZP — Website enquiry');if(context)data.set('enquiry_context',context);
 try{const r=await fetch('https://formspree.io/f/mreobzra',{method:'POST',body:data,headers:{Accept:'application/json'},signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('Please try again or email NZP directly.');setStatus('sent');}catch(e){setStatus('idle');setError('Your enquiry has not been sent. '+(e.name==='TimeoutError'?'The service timed out. Please try again or email NZP directly.':e.message));}}
 return <><PageHero label="Contact NZP" title="Start a conversation about your opportunity." description="Ask about a residual stream, industrial product, site, advisory assignment or technology partnership. A short introduction is enough to begin."/><section className="section container">
 {status==='sent'?<div className="contact-form success-panel" role="status"><h2>Thank you for contacting NZP.</h2><p>Your enquiry has been sent. The team will use the details you provided to respond.</p><Link className="text-link" to="/">Return to the homepage</Link></div>:<form className="project-form contact-form" onSubmit={submit}>
 <h2>Tell us what you would like to discuss.</h2>{context&&<p className="form-intro">Your enquiry is about <strong>{context}</strong>.</p>}
 <div className="form-grid"><label className="field"><span>Your name *</span><input name="name" required autoComplete="name" maxLength="200"/></label><label className="field"><span>Email address *</span><input name="email" type="email" required autoComplete="email" maxLength="320"/></label><label className="field"><span>Organisation</span><input name="organisation" autoComplete="organization" maxLength="300"/></label><label className="field"><span>What would you like to discuss?</span><select name="interest" defaultValue={requirements.some(([v])=>v===params.get('interest'))?params.get('interest'):'general'}>{requirements.map(([v,t])=><option value={v} key={v}>{t}</option>)}</select></label></div>
 <label className="field"><span>Your message *</span><textarea name="message" required rows="5" maxLength="6000" placeholder="Your question, location and what you would like to achieve."/></label>
 <label className="consent"><input type="checkbox" name="consent" required value="yes"/><span>I agree that NZP may use these details to respond to my enquiry. <Link to="/privacy">Privacy information</Link>.</span></label>
 <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="_gotcha" tabIndex="-1" autoComplete="off"/></label></div>
 {error&&<p className="form-error" role="alert">{error} <a href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>}
 <button className="button" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send your enquiry'}</button>
 <div className="contact-alternatives"><p>Prefer email? <a className="text-link" href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p><p>Ready to share a detailed project brief? <Link className="text-link" to="/start">Use the project screening form</Link>.</p></div>
 </form>}
 </section></>;
}
