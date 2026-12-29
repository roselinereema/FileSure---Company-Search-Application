import { CheckCircle2 } from 'lucide-react';
import CompanyCard from './CompanyCard';

export default function ResultsSection({ results, query, totalCount }) {
  return <section className="results-section" aria-live="polite">
    <div className="results-heading"><div><p className="eyebrow">SEARCH RESULTS</p><h2>Companies <span className="result-count">{results.length}</span></h2></div><div className="results-summary"><CheckCircle2 size={15} /> Showing {results.length} of {totalCount.toLocaleString('en-IN')} records</div></div>
    {results.length ? <div className="company-grid">{results.map(company => <CompanyCard key={company.company_number} company={company} query={query} />)}</div> : null}
  </section>;
}
