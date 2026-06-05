'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lock, Code } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const isLinkActive = (path: string) => {
    return pathname === path;
  };

  return (
    <header className="site-header">
      <div className="container site-header-container">
        <Link href="/" className="site-logo">
          <div className="logo-icon">
            <Code size={18} strokeWidth={2.5} />
          </div>
          <span>YAML Editor Pro</span>
        </Link>

        <nav className="site-nav">
          <Link 
            href="/yaml-validator" 
            className={`nav-link ${isLinkActive('/yaml-validator') ? 'nav-link-active' : ''}`}
          >
            Validator
          </Link>
          <Link 
            href="/yaml-formatter" 
            className={`nav-link ${isLinkActive('/yaml-formatter') ? 'nav-link-active' : ''}`}
          >
            Formatter & Beautifier
          </Link>
          <Link 
            href="/yaml-to-json" 
            className={`nav-link ${isLinkActive('/yaml-to-json') ? 'nav-link-active' : ''}`}
          >
            YAML to JSON
          </Link>
          <Link 
            href="/json-to-yaml" 
            className={`nav-link ${isLinkActive('/json-to-yaml') ? 'nav-link-active' : ''}`}
          >
            JSON to YAML
          </Link>
        </nav>

        <div className="badge-privacy">
          <Lock size={12} />
          <span>100% Client-Side (Secure)</span>
        </div>
      </div>
    </header>
  );
}
