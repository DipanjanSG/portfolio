'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/experience', 'Experience'], ['/skills', 'Skills'],
  ['/education', 'Education'], ['/achievements', 'Achievements'], ['/contact', 'Contact']
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-shell">
    <Link className="brand" href="/"><span>DS</span><b>Dipanjan.</b></Link>
    <button className="menu-button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([href,label]) =>
      <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname === href ? 'active' : ''}>{label}</Link>
    )}</nav>
  </div></header>;
}
