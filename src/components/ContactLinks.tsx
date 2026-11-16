import Link from 'next/link';
import { ArrowUpRight, FileText, GitFork, Network } from 'lucide-react';
import Magnet from '@/components/react-bits/Magnet';
import type { Language, PortfolioData } from '@/data/portfolio';

export function ContactLinks({ data, language }: { data: PortfolioData; language: Language }) {
  const es = language === 'es';
  const items = [
    { label: 'LinkedIn', detail: es ? 'Conectemos' : 'Let’s connect', href: data.contact.links.linkedin, icon: Network, external: true },
    { label: 'GitHub', detail: es ? 'Explorá mi código' : 'Explore my code', href: data.contact.links.github, icon: GitFork, external: true },
    { label: es ? 'Mi CV' : 'My resume', detail: es ? 'Experiencia y formación' : 'Experience and education', href: (language === 'es' ? '/catriel-bartezaghi-resume-es.html' : '/catriel-bartezaghi-resume.html'), icon: FileText },
  ];
  return <nav className='contact-links' aria-label={es ? 'Redes y contacto' : 'Social and contact links'}>
    {items.map(({ label, detail, href, icon: Icon, external }) => <Magnet key={label} wrapperClassName='contact-magnet' padding={35} magnetStrength={9} maxOffset={7} spring={{ stiffness: 180, damping: 20 }}>
      <Link className='contact-link' href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
        <Icon className='contact-link-icon' size={25} strokeWidth={1.5} aria-hidden='true' />
        <span><strong>{label}</strong><small>{detail}</small></span>
        <ArrowUpRight className='contact-link-arrow' size={19} aria-hidden='true' />
        {external && <span className='sr-only'>, {data.actions.openExternal}</span>}
      </Link>
    </Magnet>)}
  </nav>;
}
