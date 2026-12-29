import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, onClear, disabled }) {
  return <div className="search-wrap"><Search className="search-icon" size={21} aria-hidden="true" />
    <input id="company-search" type="search" value={value} onChange={event => onChange(event.target.value)}
      placeholder="Search by company name, previous name or CIN..." disabled={disabled}
      aria-label="Search company records" autoComplete="off" />
    {value && <button className="search-clear" type="button" onClick={onClear} aria-label="Clear search"><X size={18} /></button>}
    <kbd className="search-shortcut">↵</kbd>
  </div>;
}
