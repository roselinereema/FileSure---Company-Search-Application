import Fuse from 'fuse.js';

// Fuse searches company names, previous names and registration numbers together.
export function createCompanySearch(companies) {
  return new Fuse(companies, {
    keys: [
      { name: 'company_number', weight: 1.5 },
      { name: 'name', weight: 1.2 },
      { name: 'old_name', weight: 1.0 },
    ],
    includeScore: true,
    threshold: 0.38,
    ignoreLocation: true,
    minMatchCharLength: 2,
    shouldSort: true,
    useExtendedSearch: false,
  });
}

export function searchCompanies(fuse, query) {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];
  // Registration numbers are identifier-like: also include a case-insensitive
  // substring pass so partial numbers are dependable, not only fuzzy matches.
  const normalized = cleanQuery.toLocaleLowerCase();
  const numberMatches = fuse.getIndex().docs
    .filter(company => String(company.company_number ?? '').toLocaleLowerCase().includes(normalized))
    .map(item => ({ item, score: normalized === String(item.company_number).toLocaleLowerCase() ? 0 : 0.02 }));
  const fuzzyMatches = fuse.search(cleanQuery);
  const byId = new Map();
  [...numberMatches, ...fuzzyMatches].forEach(result => {
    const key = result.item.company_number;
    const previous = byId.get(key);
    if (!previous || result.score < previous.score) byId.set(key, result);
  });
  return [...byId.values()].sort((a, b) => a.score - b.score).map(result => ({
    ...result.item,
    relevanceScore: result.score,
  }));
}

export function getMatchedField(company, query) {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return '';
  if (String(company.company_number ?? '').toLocaleLowerCase().includes(q)) return 'Registration number';
  if (String(company.name ?? '').toLocaleLowerCase().includes(q)) return 'Company name';
  if (String(company.old_name ?? '').toLocaleLowerCase().includes(q)) return 'Previous name';
  return 'Fuzzy name match';
}
