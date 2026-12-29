import { SearchX, FileSearch, AlertCircle } from 'lucide-react';

export default function EmptyState({ type, onReset }) {
  const content = {
    initial: { Icon: FileSearch, title: 'Your company search starts here', text: 'Enter a company name, a previous name or a registration number to explore the records.' },
    noResults: { Icon: SearchX, title: 'No companies found', text: 'No companies found. Try checking your spelling or searching with a shorter company name.' },
    filtered: { Icon: SearchX, title: 'No companies match these filters', text: 'Try changing the selected state or company status, or clear your filters to see more results.' },
    invalid: { Icon: AlertCircle, title: 'Search query is too long', text: 'Please use a search term with 120 characters or fewer.' },
    error: { Icon: AlertCircle, title: 'We couldn’t load company records', text: 'Please check that companies.csv is available in the public folder, then refresh the page.' },
  }[type];
  const Icon = content.Icon;
  return <div className="empty-state"><div className="empty-icon"><Icon size={25} /></div><h3>{content.title}</h3><p>{content.text}</p>{onReset && <button type="button" className="text-action" onClick={onReset}>Clear search and filters</button>}</div>;
}
