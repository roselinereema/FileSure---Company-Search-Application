import { ListFilter, RotateCcw } from 'lucide-react';

export default function FilterPanel({ states, statuses, state, status, onStateChange, onStatusChange, onClear, hasFilters }) {
  return <div className="filter-panel"><div className="filter-label"><ListFilter size={16} /> <span>Refine results</span></div>
    <label className="filter-control"><span>State</span><select value={state} onChange={e => onStateChange(e.target.value)}><option value="">All States</option>{states.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
    <label className="filter-control"><span>Company status</span><select value={status} onChange={e => onStatusChange(e.target.value)}><option value="">All Statuses</option>{statuses.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
    <button className="clear-filters" type="button" onClick={onClear} disabled={!hasFilters}><RotateCcw size={15} /> Clear filters</button>
  </div>;
}
