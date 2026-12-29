import { useMemo, useState } from 'react';
import { ArrowRight, Database, ShieldCheck, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import ResultsSection from './components/ResultsSection';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import useCompanies from './hooks/useCompanies';
import { searchCompanies } from './utils/searchUtils';
import './App.css';

export default function App() {
  const { companies, fuse, states, statuses, loading, error } = useCompanies();
  const [query, setQuery] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');
  const trimmedQuery = query.trim();
  const invalid = query.length > 120;
  const hasFilters = Boolean(state || status);

  const results = useMemo(() => {
    if (!fuse || invalid) return [];
    // Filters and text search are applied together to the same source records.
    let matches = trimmedQuery ? searchCompanies(fuse, trimmedQuery) : (hasFilters ? companies : []);
    if (state) matches = matches.filter(company => company.state === state);
    if (status) matches = matches.filter(company => company.status === status);
    return matches;
  }, [fuse, companies, trimmedQuery, invalid, state, status, hasFilters]);

  function clearAll() { setQuery(''); setState(''); setStatus(''); }

  let emptyType = null;
  if (invalid) emptyType = 'invalid';
  else if (!trimmedQuery && !hasFilters) emptyType = 'initial';
  else if (!results.length && trimmedQuery) emptyType = 'noResults';
  else if (!results.length) emptyType = 'filtered';

  return <div id="top" className="app-shell"><Navbar />
    <main>
      <section className="hero"><div className="hero-inner">
        <div className="hero-kicker"><span className="kicker-line" /> <span>THE COMPANY INTELLIGENCE DIRECTORY</span></div>
        <h1>Find the right <span>company.</span></h1>
        <p className="hero-copy">Search Indian company records using company names, previous names or registration numbers.</p>
        <div className="search-area"><SearchBar value={query} onChange={setQuery} onClear={() => setQuery('')} disabled={loading || Boolean(error)} />
          <div className="search-hint"><Sparkles size={14} /><span>Smart search understands typos, partial names and previous company names</span></div>
        </div>
      </div></section>

      <section className="directory-content">
        <div className="trust-strip"><div className="trust-item"><span className="trust-icon"><Database size={16} /></span><div><strong>{loading ? '—' : companies.length.toLocaleString('en-IN')}</strong><span>Company records</span></div></div><div className="trust-item"><span className="trust-icon"><ShieldCheck size={16} /></span><div><strong>CSV powered</strong><span>Local data source</span></div></div><div className="trust-note"><span className="live-dot" /> Data loaded directly from the provided dataset</div></div>
        {!loading && !error && <FilterPanel states={states} statuses={statuses} state={state} status={status} onStateChange={setState} onStatusChange={setStatus} onClear={() => { setState(''); setStatus(''); }} hasFilters={hasFilters} />}
        {loading ? <LoadingState /> : error ? <><div className="error-message">{error}</div><EmptyState type="error" /></> : <>
          {trimmedQuery && !invalid && <div className="query-summary"><span>Searching for</span><strong>“{trimmedQuery}”</strong><button type="button" onClick={() => setQuery('')}>Remove search <ArrowRight size={13} /></button></div>}
          {emptyType ? <EmptyState type={emptyType} onReset={emptyType === 'initial' ? null : clearAll} /> : <ResultsSection results={results} query={trimmedQuery} totalCount={companies.length} />}
        </>}
      </section>
    </main>
    <footer className="footer"><div className="footer-inner"><span className="footer-brand">FileSure<span>.</span></span><span>Company information, made easier to find.</span><span>© {new Date().getFullYear()} FileSure</span></div></footer>
  </div>;
}
