'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import type { Language, PortfolioData } from '@/data/portfolio';

type NavbarData = Pick<PortfolioData, 'actions' | 'languageToggle' | 'nav'> & {
  hero: Pick<PortfolioData['hero'], 'name'>;
};

export function Navbar({ data, language }: { data: NavbarData; language: Language }) {
  const pathname = usePathname();
  const other = language === 'es' ? 'en' : 'es';
  const otherPath = pathname.replace(/^\/(es|en)(?=\/|$)/, `/${other}`);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const methodPath = `/${language}#capabilities`;
  const methodLabel = language === 'es' ? 'Cómo trabajo' : 'How I work';
  const links = [['experience', data.nav.experience], ['contact', data.nav.contact]];
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className='site-header'>
      <ScrollProgress />
      <div className='site-nav'>
        {/* A document navigation also resets page animations and returns to the top. */}
        <a href={`/${language}`} className='site-brand' onClick={close} aria-label={`${data.hero.name} — ${language === 'es' ? 'Inicio' : 'Home'}`}><span>cb.</span><span>{data.hero.name}</span></a>
        <nav className='site-desktop-links' aria-label={language === 'es' ? 'Navegación principal' : 'Main navigation'}><Link href={methodPath} aria-current={pathname === methodPath ? 'page' : undefined}>{methodLabel}</Link>{links.slice(0, -1).map(([id, label]) => <Link key={id} href={`/${language}#${id}`}>{label}</Link>)}</nav>
        <div className='site-actions'>
          <Link className='site-resume' href={(language === 'es' ? '/catriel-bartezaghi-resume-es.html' : '/catriel-bartezaghi-resume.html')} onClick={close}>{data.actions.resume}</Link>
          <a className='site-language' href={otherPath} hrefLang={other} aria-label={data.languageToggle.label} onClick={event => { event.currentTarget.href = `${otherPath}${window.location.search}${window.location.hash}`; close(); }}>{other.toUpperCase()}</a>
          <Link className='site-contact' href={`/${language}#contact`} onClick={close}>{data.nav.contact}<span aria-hidden='true'>↗</span></Link>
          <button ref={toggle} className='site-menu-toggle' type='button' aria-label={language === 'es' ? (open ? 'Cerrar menú' : 'Abrir menú') : (open ? 'Close menu' : 'Open menu')} aria-expanded={open} aria-controls='mobile-navigation' onClick={() => setOpen(value => !value)}>{open ? <X size={21} aria-hidden='true' /> : <Menu size={21} aria-hidden='true' />}</button>
        </div>
      </div>
      {open ? <nav className='site-mobile-links' id='mobile-navigation' aria-label={language === 'es' ? 'Navegación móvil' : 'Mobile navigation'}><Link href={methodPath} aria-current={pathname === methodPath ? 'page' : undefined} onClick={close}>{methodLabel}<span aria-hidden='true'>↗</span></Link>{links.map(([id, label]) => <Link key={id} href={`/${language}#${id}`} onClick={close}>{label}<span aria-hidden='true'>↗</span></Link>)}<Link href={(language === 'es' ? '/catriel-bartezaghi-resume-es.html' : '/catriel-bartezaghi-resume.html')} onClick={close}>{data.actions.resume}<span aria-hidden='true'>↗</span></Link></nav> : null}
    </header>
  );
}
