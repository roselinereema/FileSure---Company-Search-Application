import { LoaderCircle } from 'lucide-react';
export default function LoadingState() {
  return <div className="loading-state" role="status"><LoaderCircle className="spinner" size={28} /><strong>Loading company records</strong><span>Preparing the FileSure company directory…</span></div>;
}
