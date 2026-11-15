import { ArrowDown, CheckCheck, GitBranch } from 'lucide-react';
import type { Language } from '@/data/portfolio';

export function HomeMethodVisual({ language }: { language: Language }) {
  const es = language === 'es';
  return <figure className='method-workbench'>
    <div className='method-workbench-heading'><span className='method-signal' aria-hidden='true' /><span>{es ? 'Desarrollo de punta a punta' : 'End-to-end development'}</span><GitBranch size={17} aria-hidden='true' /></div>
    <ol>
      <li><span className='method-step-index'>01</span><div><small>{es ? 'Yo decido' : 'I decide'}</small><h3>{es ? 'Negocio, alcance y arquitectura.' : 'Business, scope and architecture.'}</h3><p>{es ? 'Entiendo la necesidad y defino qué construir, por qué y con qué criterios.' : 'I understand the need and define what to build, why and to what standard.'}</p></div></li>
      <li><span className='method-step-index'>02</span><div><small>{es ? 'Delego a agentes' : 'I delegate to agents'}</small><h3>{es ? 'Implementación con contexto.' : 'Implementation with context.'}</h3><p>{es ? 'Coordino análisis, código, pruebas y documentación con instrucciones y objetivos claros.' : 'I coordinate analysis, code, tests and documentation with clear instructions and goals.'}</p><div className='method-workstreams' aria-hidden='true'><span>{es ? 'Código' : 'Code'}</span><span>{es ? 'Pruebas' : 'Tests'}</span><span>Docs</span></div></div></li>
      <li><span className='method-step-index'><CheckCheck size={18} aria-hidden='true' /><span className='sr-only'>03</span></span><div><small>{es ? 'Yo valido' : 'I validate'}</small><h3>{es ? 'La entrega es mi responsabilidad.' : 'I own the delivery.'}</h3><p>{es ? 'Reviso las decisiones y el resultado antes de dar el trabajo por terminado.' : 'I review decisions and results before considering the work complete.'}</p></div></li>
    </ol>
    <figcaption><ArrowDown size={14} aria-hidden='true' />{es ? 'El criterio guía la ejecución. La revisión la hace avanzar.' : 'Judgment guides execution. Review moves it forward.'}</figcaption>
  </figure>;
}
