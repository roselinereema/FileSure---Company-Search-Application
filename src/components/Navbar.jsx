import { Building2, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  return <header className="navbar"><div className="nav-inner">
    <a className="brand" href="#top" aria-label="FileSure home"><span className="brand-mark"><ShieldCheck size={21} strokeWidth={2.3} /></span><span>FileSure<span className="brand-dot">.</span></span></a>
    <div className="nav-right"><span className="nav-icon"><Building2 size={16} /></span><span>Company Search</span><span className="nav-divider" /><span className="nav-caption">Indian company records</span></div>
  </div></header>;
}
