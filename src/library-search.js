export const cataloguePath = '/knowledge/independent-reports';
export const chartPath = '/knowledge/charts-graphs';
export const photoPath = '/knowledge/photographs';
export const priorities = {3: 'Core reading', 2: 'Supporting reading', 1: 'Background'};

export function documentPath(doc) {
  const slug = doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return cataloguePath + '/' + doc.id.toLowerCase() + '-' + slug;
}

const formats = [
  ['White papers', /white paper/i], ['Patents', /patent/i], ['Charts & graphs', /chart|graph image/i],
  ['Case studies', /case study/i], ['Project records', /project (report|test)|technical assistance/i],
  ['Standards & permits', /standard|permit|regulat|guidance/i],
  ['Presentations', /presentation|slide|conference programme/i],
  ['Government reports', /government|public feasibility|EU technical|international agency/i],
  ['Research papers', /journal|academic|peer-reviewed|conference paper|open-access|review article|thesis|IEEE paper|research paper|conference\/technical/i],
  ['Industry reports', /report|study|technical paper|handbook|briefing/i]
];

export function documentFormat(doc) {
  return formats.find(([,pattern]) => pattern.test(doc.type))?.[0] || 'Other';
}

export function normalise(value) {
  return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}

export function searchIndex(doc) {
  const fields = [doc.id, doc.title, doc.organisation, ...(doc.authors || []), doc.reportNumber,
    doc.year, doc.type, documentFormat(doc), doc.category, doc.summary, doc.keyFindings, doc.pdfFile,
    ...(doc.keywords || []), ...(doc.figures || []).map(figure => figure.caption)];
  return normalise(fields.filter(Boolean).join(' '));
}

export function matchesQuery(index, query) {
  return normalise(query).split(/\s+/).every(term => index.includes(term));
}
