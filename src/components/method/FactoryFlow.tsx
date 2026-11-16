'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, ArrowUpRight, Code2, FileText, GitBranch, ScanSearch, ShieldCheck, Undo2 } from 'lucide-react';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import SpotlightCard from '@/components/react-bits/SpotlightCard';
import { factoryFlow } from '@/data/factory-flow';
import type { Language } from '@/data/portfolio';
import './factory-flow.css';

const stageIcons = [FileText, Code2, ScanSearch, ShieldCheck];

export function FactoryFlow({ language }: { language: Language }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const es = language === 'es';
  const stages = factoryFlow[language];

  const navigate = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const destinations: Record<string, number> = {
      ArrowRight: (index + 1) % stages.length,
      ArrowLeft: (index + stages.length - 1) % stages.length,
      Home: 0,
      End: stages.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className='factory-flow'>
      <div className='factory-flow-heading'>
        <span><GitBranch size={16} aria-hidden='true' />Factory / {es ? 'De la definición a la entrega' : 'From definition to delivery'}</span>
        <span>{es ? 'Explorá cada etapa' : 'Explore each stage'}<ArrowUpRight size={14} aria-hidden='true' /></span>
      </div>

      <AnimatedContent distance={22} duration={0.65} stagger={0.08} className='factory-flow-stages' role='tablist' aria-label={es ? 'Etapas de la factory' : 'Factory stages'}>
        {stages.map((stage, index) => {
          const Icon = stageIcons[index];
          const active = selected === index;
          return (
            <SpotlightCard key={stage.label} className={`factory-flow-card${active ? ' is-selected' : ''}`} spotlightColor='#a9c7df' intensity={0.12} borderGlow={0.4} spotlightSize={240} proximity={30} flare={false}>
              <button
                ref={element => { tabs.current[index] = element; }}
                type='button'
                role='tab'
                id={`${id}-tab-${index}`}
                aria-selected={active}
                aria-controls={`${id}-panel-${index}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={event => navigate(event, index)}
              >
                <span className='factory-flow-card-top'><Icon size={22} strokeWidth={1.4} aria-hidden='true' /><ArrowUpRight size={16} aria-hidden='true' /></span>
                <strong>{stage.label}</strong>
                <span className='factory-flow-card-summary'>{stage.summary}</span>
                <span className='factory-flow-card-line' aria-hidden='true' />
              </button>
            </SpotlightCard>
          );
        })}
      </AnimatedContent>

      {stages.map((stage, index) => (
        <div key={stage.label} role='tabpanel' id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} tabIndex={0} hidden={selected !== index} className='factory-flow-panel'>
          {selected === index && (
            <AnimatedContent key={`${language}-${index}`} trigger='mount' distance={14} duration={0.4} className='factory-flow-detail'>
              <div className='factory-flow-explanation'>
                <span className='factory-flow-label'>{es ? 'Etapa' : 'Stage'} {index + 1} / {stages.length}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                {index < stages.length - 1 && (
                  <button type='button' className='factory-flow-next' onClick={() => {
                    setSelected(index + 1);
                    tabs.current[index + 1]?.focus();
                  }}>{stages[index + 1].label}<ArrowRight size={16} aria-hidden='true' /></button>
                )}
              </div>
              <div className='factory-flow-evidence'>
                <div className='factory-flow-evidence-heading'><FileText size={16} aria-hidden='true' /><span>{stage.artifact}</span></div>
                <dl>{stage.evidence.map(item => (
                  <div key={item.label}><dt>{item.label}</dt><dd>{item.detail}</dd></div>
                ))}</dl>
              </div>
            </AnimatedContent>
          )}
        </div>
      ))}

      <div className='factory-flow-outcomes'>
        <div className='factory-flow-outcomes-heading'><span /><span>{es ? 'Después de validar' : 'After validation'}</span><span /></div>
        <div className='factory-flow-outcome-grid'>
          <div className='factory-flow-outcome'><Undo2 size={19} aria-hidden='true' /><div><strong>{es ? 'Si hay hallazgos, volver a corregir.' : 'If there are findings, return to corrections.'}</strong><p>{es ? 'Conservar la evidencia y repetir los controles necesarios. Un bloqueo detiene la integración.' : 'Preserve evidence and repeat the necessary checks. A blocker stops integration.'}</p></div></div>
          <div className='factory-flow-outcome factory-flow-outcome-ready'><GitBranch size={19} aria-hidden='true' /><div><strong>{es ? 'Con evidencia y validación, integrar.' : 'With evidence and validation, integrate.'}</strong><p>{es ? 'Reunir los resultados de la versión evaluada. La decisión final queda bajo mi responsabilidad.' : 'Gather results for the evaluated revision. The final decision remains my responsibility.'}</p></div></div>
        </div>
      </div>
    </div>
  );
}
