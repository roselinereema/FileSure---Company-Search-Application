import { useEffect, useMemo, useState } from 'react';
import Papa from 'papaparse';
import { createCompanySearch } from '../utils/searchUtils';

const REQUIRED_COLUMNS = ['company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr'];

export default function useCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function loadCsv() {
      try {
        const response = await fetch('/companies.csv');
        if (!response.ok) throw new Error(`Could not load companies.csv (HTTP ${response.status}).`);
        const csvText = await response.text();
        const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: 'greedy', transformHeader: h => h.trim() });
        if (parsed.errors.length) {
          const fatal = parsed.errors.find(item => item.code !== 'TooManyFields' && item.code !== 'TooFewFields');
          if (fatal) throw new Error(`CSV parsing failed: ${fatal.message}`);
        }
        const headers = parsed.meta.fields ?? [];
        const missing = REQUIRED_COLUMNS.filter(column => !headers.includes(column));
        if (missing.length) throw new Error(`CSV is missing required columns: ${missing.join(', ')}.`);
        const cleaned = parsed.data.map(row => Object.fromEntries(REQUIRED_COLUMNS.map(key => [key, String(row[key] ?? '').trim()])))
          .filter(row => row.company_number || row.name);
        if (!cleaned.length) throw new Error('The CSV file does not contain any usable company records.');
        if (!cancelled) setCompanies(cleaned);
      } catch (err) {
        if (!cancelled) setError(err.message || 'An unexpected error occurred while loading the company data.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadCsv();
    return () => { cancelled = true; };
  }, []);

  const fuse = useMemo(() => companies.length ? createCompanySearch(companies) : null, [companies]);
  const states = useMemo(() => [...new Set(companies.map(c => c.state).filter(Boolean))].sort((a, b) => a.localeCompare(b)), [companies]);
  const statuses = useMemo(() => [...new Set(companies.map(c => c.status).filter(Boolean))].sort((a, b) => a.localeCompare(b)), [companies]);
  return { companies, fuse, states, statuses, loading, error };
}
