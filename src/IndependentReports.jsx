import React, {useState, useMemo} from 'react';
import {Link, useParams} from 'react-router-dom';
import Download from 'lucide-react/dist/esm/icons/download.js';
import ExternalLink from 'lucide-react/dist/esm/icons/external-link.js';
import Search from 'lucide-react/dist/esm/icons/search.js';
import FileText from 'lucide-react/dist/esm/icons/file-text.js';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.js';
import MoveUpRight from 'lucide-react/dist/esm/icons/move-up-right.js';

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}


function mapDocumentType(originalType) {
  const typeMap = {
    'Journal article': ['Journal article', 'Academic paper', 'Research paper', 'Peer-reviewed article'],
    'Government report': ['Government report', 'Government document', 'Technical report (government)', 'White paper (government)'],
    'Industry report': ['Industry report', 'Technical report', 'White paper', 'Technical paper', 'Case study', 'Commercial white paper'],
    'Standard / permit': ['Standard', 'Permit', 'Regulation', 'Guideline', 'Code'],
    'Patent': ['Patent', 'Patent document'],
    'Presentation': ['Presentation', 'Conference paper', 'Slide deck', 'Conference presentation'],
    'Case study': ['Case study', 'Project report']
  };
  
  for (const [category, types] of Object.entries(typeMap)) {
    if (types.some(t => originalType.toLowerCase().includes(t.toLowerCase()))) {
      return category;
    }
  }
  return 'Other';
}


function PageHero({label, title, description, children}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="eyebrow"><span />{label}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
}

function LibraryPage({libraryData}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');

  const categories = useMemo(() => 
    libraryData.categories.map(c => c.name),
    [libraryData]
  );

  const types = useMemo(() => {
    return ['Journal article', 'Government report', 'Industry report', 'Standard / permit', 'Patent', 'Presentation', 'Case study', 'Other'];
  }, [libraryData]);

  const years = useMemo(() => {
    const allYears = [...new Set(libraryData.documents.map(d => d.year).filter(Boolean))];
    return allYears.sort((a, b) => b - a);
  }, [libraryData]);

  const filteredDocuments = useMemo(() => {
    return libraryData.documents.filter(doc => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm || 
        doc.title.toLowerCase().includes(searchLower) ||
        doc.organisation.toLowerCase().includes(searchLower) ||
        doc.summary.toLowerCase().includes(searchLower);
      
      const matchesCategory = !categoryFilter || doc.category === categoryFilter;
      const matchesType = !typeFilter || mapDocumentType(doc.type) === typeFilter;
      const matchesYear = !yearFilter || String(doc.year) === yearFilter;

      return matchesSearch && matchesCategory && matchesType && matchesYear;
    });
  }, [libraryData.documents, searchTerm, categoryFilter, typeFilter, yearFilter]);

  const groupedDocuments = useMemo(() => {
    const groups = {};
    filteredDocuments.forEach(doc => {
      if (!groups[doc.category]) {
        groups[doc.category] = [];
      }
      groups[doc.category].push(doc);
    });
    return groups;
  }, [filteredDocuments]);

  const hasActiveFilters = searchTerm || categoryFilter || typeFilter || yearFilter;

  return (
    <>
      <PageHero
        label="Knowledge / Research & reports"
        title="Independent Reports and White Papers"
        description="A curated library of third-party and team-authored research on waste conversion, hydrogen and resource recovery. Inclusion is not an endorsement of NZP and does not show NZP performance. Third-party copyright is acknowledged throughout."
      />

      <section className="section container">
        <div className="section-head">
          <div>
            <div className="eyebrow"><span />Filter & search</div>
            <h2>Explore {libraryData.counts.included} documents</h2>
          </div>
          <div className="directory-search">
            <div style={{position: 'relative'}}>
              <Search size={18} style={{position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', pointerEvents: 'none'}} />
              <input
                type="search"
                placeholder="Search titles, organisations, summaries..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{paddingLeft: '45px'}}
                aria-label="Search library"
              />
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px'}}>
              <label className="field" style={{margin: 0}}>
                <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} aria-label="Filter by category">
                  <option value="">All categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </label>
              <label className="field" style={{margin: 0}}>
                <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} aria-label="Filter by document type">
                  <option value="">All types</option>
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label className="field" style={{margin: 0}}>
                <select value={yearFilter} onChange={e => setYearFilter(e.target.value)} aria-label="Filter by year">
                  <option value="">All years</option>
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="catalogue-count">
            <p style={{margin: 0}}>
              Showing {filteredDocuments.length} of {libraryData.counts.included} documents
              {(categoryFilter || typeFilter || yearFilter || searchTerm) && (
                <> · <button 
                  onClick={() => {
                    setSearchTerm('');
                    setCategoryFilter('');
                    setTypeFilter('');
                    setYearFilter('');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--cyan)',
                    textDecoration: 'underline',
                    padding: 0,
                    cursor: 'pointer',
                    font: 'inherit'
                  }}
                >
                  Clear filters
                </button></>
              )}
            </p>
          </div>
        )}

        {filteredDocuments.length === 0 ? (
          <div className="catalogue-empty">
            <h3>No documents match your search</h3>
            <p>Try different filters or search terms to find what you're looking for.</p>
            <button 
              className="button secondary"
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('');
                setTypeFilter('');
                setYearFilter('');
              }}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            {Object.entries(groupedDocuments).map(([category, docs]) => (
              <div key={category} style={{marginTop: '50px'}}>
                <h3 style={{fontSize: '28px', marginBottom: '30px', color: 'var(--navy)'}}>{category}</h3>
                <div className="catalogue-grid">
                  {docs.map(doc => (
                    <Link 
                      key={doc.id}
                      to={`/knowledge/independent-reports/${doc.id.toLowerCase()}-${slugify(doc.title)}`}
                      className="catalogue-card"
                    >
                      <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px'}}>
                        <div className="small-label">{doc.type}</div>
                        {doc.affiliation === 'nzp-team' && (
                          <div className="small-label" style={{background: 'var(--cyan)', color: 'white'}}>NZP team-authored</div>
                        )}
                      </div>
                      <img 
                        src={`/library/covers/${doc.cover}`}
                        alt={`${doc.title} cover`}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxWidth: '300px',
                          margin: '0 auto',
                          display: 'block',
                          border: '1px solid var(--line)'
                        }}
                      />
                      <h2>{doc.title}</h2>
                      <p style={{fontSize: '14px', color: 'var(--muted)', marginBottom: '8px'}}>
                        {doc.organisation} · {doc.yearLabel}
                      </p>
                      <p>{doc.summary}</p>
                      {doc.relevance && (
                        <p style={{fontSize: '13px', color: 'var(--muted)', fontStyle: 'italic', marginTop: '8px'}}>
                          Relevance: {doc.relevance}
                        </p>
                      )}
                      <details>
                        <summary>
                          Key findings <ChevronDown size={16} />
                        </summary>
                        <p style={{fontSize: '14px', marginTop: '12px', color: 'var(--muted)'}}>{doc.keyFindings}</p>
                      </details>
                      <div className="catalogue-links">
                        {doc.access === 'download' ? (
                          <span style={{fontSize: '13px', color: 'var(--cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px'}}>
                            <Download size={16} /> Download PDF
                          </span>
                        ) : doc.externalUrl ? (
                          <span style={{fontSize: '13px', color: 'var(--cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px'}}>
                            <ExternalLink size={16} /> View at publisher
                          </span>
                        ) : (
                          <span style={{fontSize: '13px', color: 'var(--muted)'}}>Summary only</span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}

        <div className="note" style={{marginTop: '50px'}}>
          <FileText />
          <div>
            <h3>About this library</h3>
            <p>
              This collection represents independent third-party research, government reports, academic publications and industry white papers that inform NZP's technical approach. 
              Documents marked for download are hosted here under open licences or public-sector permissions. 
              External documents link to their publisher's website and are not hosted by NZP. 
              All attribution and copyright notices are preserved.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function DocumentDetail({libraryData}) {
  const {slug} = useParams();
  
  const doc = useMemo(() => {
    return libraryData.documents.find(d => {
      const docSlug = `${d.id.toLowerCase()}-${slugify(d.title)}`;
      return docSlug === slug;
    });
  }, [slug, libraryData]);

  if (!doc) {
    return (
      <PageHero 
        label="Document not found"
        title="This document could not be found."
        description="Please return to the library to browse available documents."
      >
        <Link to="/knowledge/independent-reports" className="button">Return to library</Link>
      </PageHero>
    );
  }

  return (
    <>
      <PageHero
        label={`Knowledge / ${doc.type}`}
        title={doc.title}
        description={`${doc.organisation} · ${doc.yearLabel}`}
      >
        <div className="button-row" style={{marginTop: '25px'}}>
          {doc.access === 'download' && doc.pdfFile && (
            <a 
              href={`/library/pdfs/${doc.pdfFile}`}
              download
              className="button"
              style={{gap: '10px'}}
            >
              <Download size={18} /> Download PDF
            </a>
          )}
          {doc.access === 'external' && doc.externalUrl && (
            <a 
              href={doc.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
              style={{gap: '10px'}}
            >
              <ExternalLink size={18} /> View at publisher
            </a>
          )}
          <Link to="/knowledge/independent-reports" className="button secondary">
            Return to library
          </Link>
        </div>
      </PageHero>

      <section className="section container">
        <div style={{display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '60px', alignItems: 'start'}}>
          <div>
            <img 
              src={`/library/covers/${doc.cover}`}
              alt={`${doc.title} cover`}
              style={{
                width: '100%',
                height: 'auto',
                border: '1px solid var(--line)',
                marginBottom: '30px'
              }}
            />
            <div className="note" style={{marginTop: 0}}>
              <FileText />
              <div>
                <h3 style={{fontSize: '16px', marginBottom: '10px'}}>Attribution</h3>
                <p style={{fontSize: '13px'}}>{doc.attribution}</p>
              </div>
            </div>
          </div>

          <div>
            <div style={{marginBottom: '40px'}}>
              <h2 style={{fontSize: '34px', marginBottom: '15px'}}>Summary</h2>
              <p style={{fontSize: '17px', lineHeight: '1.8', color: 'var(--ink)'}}>{doc.summary}</p>
            </div>

            <div style={{marginBottom: '40px'}}>
              <h2 style={{fontSize: '34px', marginBottom: '15px'}}>Key findings</h2>
              <p style={{fontSize: '17px', lineHeight: '1.8', color: 'var(--ink)'}}>{doc.keyFindings}</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '15px',
              padding: '25px',
              background: 'var(--wash)',
              border: '1px solid var(--line)',
              marginBottom: '40px'
            }}>
              <div>
                <span className="small-label">CATEGORY</span>
                <p style={{fontSize: '15px', marginTop: '8px'}}>{doc.category}</p>
              </div>
              <div>
                <span className="small-label">DOCUMENT TYPE</span>
                <p style={{fontSize: '15px', marginTop: '8px'}}>{doc.type}</p>
              </div>
              <div>
                <span className="small-label">ORGANISATION</span>
                <p style={{fontSize: '15px', marginTop: '8px'}}>{doc.organisation}</p>
              </div>
              <div>
                <span className="small-label">YEAR</span>
                <p style={{fontSize: '15px', marginTop: '8px'}}>{doc.yearLabel}</p>
              </div>
            </div>

            {doc.figures && doc.figures.length > 0 && (
              <div style={{marginBottom: '40px'}}>
                <h2 style={{fontSize: '34px', marginBottom: '25px'}}>Figures</h2>
                <div style={{display: 'flex', flexDirection: 'column', gap: '30px'}}>
                  {doc.figures.map((fig, idx) => (
                    <figure key={idx} style={{margin: 0}}>
                      <img 
                        src={`/library/figures/${fig.filename}`}
                        alt={fig.caption}
                        style={{
                          width: '100%',
                          height: 'auto',
                          border: '1px solid var(--line)'
                        }}
                      />
                      <figcaption style={{
                        fontSize: '13px',
                        color: 'var(--muted)',
                        marginTop: '12px',
                        lineHeight: '1.6'
                      }}>
                        {fig.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            <div className="button-row">
              {doc.access === 'download' && doc.pdfFile && (
                <a 
                  href={`/library/pdfs/${doc.pdfFile}`}
                  download
                  className="button"
                  style={{gap: '10px'}}
                >
                  <Download size={18} /> Download PDF
                </a>
              )}
              {doc.access === 'external' && doc.externalUrl && (
                <a 
                  href={doc.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button"
                  style={{gap: '10px'}}
                >
                  <ExternalLink size={18} /> View at publisher
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div>
            <div className="eyebrow"><span />Related resources</div>
            <h2>Discover more evidence</h2>
            <p>Explore validation, modelling and the development pathway that connects research with practical projects.</p>
          </div>
          <Link to="/evidence" className="button">View evidence & validation</Link>
        </div>
      </section>
    </>
  );
}

export {LibraryPage, DocumentDetail};
