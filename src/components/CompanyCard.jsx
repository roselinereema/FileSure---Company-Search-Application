import { CalendarDays, MapPin, Hash, IndianRupee, Building2, History } from 'lucide-react';
import { displayValue, formatCurrency, formatDate } from '../utils/formatUtils';
import { getMatchedField } from '../utils/searchUtils';

function statusClass(status) {
  const value = String(status || '').toLowerCase();
  if (value === 'active') return 'active';
  if (value === 'amalgamated') return 'amalgamated';
  if (value.includes('liquidation')) return 'liquidation';
  if (value.includes('strike')) return 'strike-off';
  return 'default';
}

function Highlight({ text, query }) {
  const value = displayValue(text);
  const q = query.trim();
  if (!q || value === 'Not available') return value;
  const index = value.toLocaleLowerCase().indexOf(q.toLocaleLowerCase());
  if (index < 0) return value;
  return <>{value.slice(0, index)}<mark>{value.slice(index, index + q.length)}</mark>{value.slice(index + q.length)}</>;
}

export default function CompanyCard({ company, query }) {
  const matchedField = getMatchedField(company, query);
  return <article className="company-card">
    <div className="card-top"><div className="company-avatar"><Building2 size={20} /></div><div className="company-heading"><h3><Highlight text={company.name} query={query} /></h3><div className="cin-line"><Hash size={13} /><span>{displayValue(company.company_number)}</span></div></div><span className={`status-badge ${statusClass(company.status)}`}><i />{displayValue(company.status)}</span></div>
    {company.old_name && <div className="previous-name"><History size={14} /><span>Previously known as</span><strong><Highlight text={company.old_name} query={query} /></strong></div>}
    {matchedField === 'Fuzzy name match' && <div className="match-note">Close match in company name</div>}
    <div className="company-meta"><div className="meta-item"><MapPin size={15} /><div><span>Registered state</span><strong>{displayValue(company.state)}</strong></div></div>
      <div className="meta-item"><CalendarDays size={15} /><div><span>Incorporated</span><strong>{formatDate(company.incorporated)}</strong></div></div>
      <div className="meta-item"><IndianRupee size={15} /><div><span>Paid-up capital</span><strong>{formatCurrency(company.paid_up_capital_inr)}</strong></div></div></div>
  </article>;
}
