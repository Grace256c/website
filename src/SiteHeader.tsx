'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Brand from './Brand';
import { Icon } from './Icons';
import { DOCS, DOWNLOADS, FORUM, GITHUB, docs } from './site';

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const focusFirstLink = useRef(false);
  const pathname = (usePathname() || '/').replace(/\/$/, '') || '/';

  useEffect(() => {
    // The menu is visible after React commits its expanded state.
    if (menuOpen && focusFirstLink.current) {
      focusFirstLink.current = false;
      firstLinkRef.current?.focus();
    }
  }, [menuOpen]);

  function handleMenuEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || !menuOpen) {
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Brand />
        <span className="brand-descriptor">
          open data
          <br />
          ensemble
        </span>
        <nav
          aria-label="Main navigation"
          className={`main-nav ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(false)}
          onKeyDown={handleMenuEscape}
          id="main-navigation"
        >
          <div className="nav-group">
            <Link
              ref={firstLinkRef}
              href="/community"
              aria-current={
                pathname === '/community'
                  ? 'page'
                  : pathname.startsWith('/community/')
                    ? 'true'
                    : undefined
              }
            >
              Community
            </Link>
            <div className="nav-dropdown">
              <Link href="/community">Overview</Link>
              <Link href="/community#events">Events</Link>
              <Link href="/community#get-involved">Get involved</Link>
              <a href={FORUM} target="_blank" rel="noreferrer">
                Forum
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <a href={DOCS} target="_blank" rel="noreferrer">
            Documentation{' '}
            <Icon name="diagonal" size="var(--icon-size-site-13)" />
          </a>
          <a
            className="mobile-start"
            href={DOWNLOADS}
            target="_blank"
            rel="noreferrer"
          >
            Download <Icon name="diagonal" size="var(--icon-size-sm)" />
          </a>
          <a
            className="mobile-start"
            href={docs.gettingStarted}
            target="_blank"
            rel="noreferrer"
          >
            Get started <Icon name="diagonal" size="var(--icon-size-sm)" />
          </a>
        </nav>
        <a
          className="header-github"
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          aria-label="ODE on GitHub"
        >
          <Icon name="github" size="var(--icon-size-site-21)" />
        </a>
        <a
          className="button button-outline header-cta header-download"
          href={DOWNLOADS}
          target="_blank"
          rel="noreferrer"
        >
          Download
        </a>
        <a
          className="button button-dark header-cta"
          href={docs.gettingStarted}
          target="_blank"
          rel="noreferrer"
        >
          Get started <Icon name="diagonal" size="var(--icon-size-sm)" />
        </a>
        <button
          ref={toggleRef}
          id="menu-toggle"
          className="icon-button menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={(event) => {
            // Keyboard and assistive technology activation have no click count.
            focusFirstLink.current = !menuOpen && event.detail === 0;
            setMenuOpen(!menuOpen);
          }}
          onKeyDown={handleMenuEscape}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size="var(--icon-size-lg)" />
        </button>
      </div>
    </header>
  );
}
