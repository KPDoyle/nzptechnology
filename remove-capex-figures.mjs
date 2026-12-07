import { readFileSync, writeFileSync } from 'fs';

const file = 'src/App.jsx';
let content = readFileSync(file, 'utf8');

// Find and replace the visual metrics grid section with unapproved figures
// This is the section with "+100% / ~+71% / ~30%" figures
const oldMetrics = `<div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'35px',marginTop:'50px',padding:'40px',border:'1px solid var(--line)',background:'var(--wash)'}}><div style={{textAlign:'center'}}><div style={{fontSize:'54px',fontWeight:300,letterSpacing:'-.045em',color:'var(--cyan)'}}>+100%</div><p style={{fontSize:'16px',marginTop:'12px'}}>Installed gasification capacity</p></div><div style={{textAlign:'center'}}><div style={{fontSize:'54px',fontWeight:300,letterSpacing:'-.045em',color:'var(--navy)'}}>~+71%</div><p style={{fontSize:'16px',marginTop:'12px'}}>Indicative capital investment</p></div><div style={{textAlign:'center',paddingLeft:'35px',borderLeft:'2px solid var(--line)'}}><div style={{fontSize:'54px',fontWeight:300,letterSpacing:'-.045em',color:'var(--cyan)'}}>~30%</div><p style={{fontSize:'16px',marginTop:'12px'}}>Second-unit capital saving</p></div></div><p className="fine-print" style={{marginTop:'28px'}}>Illustrative 2 × 5 MW co-located configuration based on preliminary NZP scale studies. Target second-module capital saving is an indicative co-located expansion estimate, subject to engineering and site assessment.</p>`;

// Replace with qualitative description only - no specific figures
const newQualitative = `<div style={{marginTop:'40px',padding:'35px',border:'1px solid var(--line)',background:'var(--wash)'}}><h3 style={{fontSize:'24px',marginBottom:'20px'}}>The modular advantage</h3><p style={{fontSize:'17px',lineHeight:'1.75',marginBottom:'18px'}}>Progressive investment in standardised gasification modules enables projects to benefit from attractive repeat procurement, larger shared downstream production systems, common utilities and infrastructure, and shared operational and maintenance resources.</p><p style={{fontSize:'17px',lineHeight:'1.75'}}>Additional modules at a co-located site can achieve lower incremental capital investment per unit of capacity through these economies of scale.</p></div>`;

if (content.includes(oldMetrics)) {
  content = content.replace(oldMetrics, newQualitative);
  console.log('✅ Removed specific capex figures (+100% / ~+71% / ~30%) and replaced with qualitative description');
} else {
  console.log('⚠️  Could not find exact metrics section - checking alternative patterns...');
  
  // Try a more flexible pattern
  if (content.includes('+100%') && content.includes('~+71%') && content.includes('~30%')) {
    // Find the section containing these figures
    const startPattern = "07 / The economics of modular scale";
    const endPattern = "Standardise the technology. Scale the infrastructure. Improve the economics.";
    
    const startIdx = content.indexOf(startPattern);
    const endIdx = content.indexOf(endPattern, startIdx);
    
    if (startIdx !== -1 && endIdx !== -1) {
      // Extract the section
      const beforeSection = content.substring(0, startIdx);
      const afterEndMarker = content.substring(endIdx + endPattern.length);
      
      // Rebuild section 7 qualitatively
      const newSection = `07 / The economics of modular scale</Eyebrow><h2>Progressive investment.<br/>Economies of scale.</h2><p className="large-copy" style={{marginTop:'24px',maxWidth:'860px'}}>Standardised gasification modules with shared downstream production infrastructure.</p>${newQualitative}<p style={{fontSize:'17px',lineHeight:'1.75',color:'var(--muted)',maxWidth:'860px',marginTop:'40px'}}>Unlike conventional large, bespoke waste treatment facilities, NZP's modular technology is designed to support progressive investment.</p><p style={{fontSize:'17px',lineHeight:'1.75',color:'var(--muted)',maxWidth:'860px',marginTop:'18px'}}>Additional gasification modules can benefit from attractive repeat procurement, larger shared downstream production systems, common utilities and infrastructure, and shared operational and maintenance resources.</p><div style={{marginTop:'38px'}}><h3 style={{fontSize:'26px',marginBottom:'22px'}}>The resulting economies of scale create the potential for:</h3><ul style={{paddingLeft:'28px'}}>{['Lower incremental capital investment per unit of capacity','Lower operating costs per tonne of waste processed','Reduced concentration of gasifier operational risk','Phased investment aligned with feedstock and market demand'].map(t=><li key={t} style={{fontSize:'16px',padding:'8px 0'}}>{t}</li>)}</ul></div><div style={{marginTop:'45px',textAlign:'center',padding:'35px',background:'var(--navy)',color:'white'}}><p style={{fontSize:'21px',fontWeight:500,color:'white'}}>Standardise the technology. Scale the infrastructure. Improve the economics.`;
      
      content = beforeSection + newSection + afterEndMarker;
      console.log('✅ Rebuilt section 7 qualitatively without specific figures');
    } else {
      console.error('❌ Could not locate section boundaries');
      process.exit(1);
    }
  } else {
    console.error('❌ Figures not found in file');
    process.exit(1);
  }
}

writeFileSync(file, content);
console.log('✅ File updated successfully');
