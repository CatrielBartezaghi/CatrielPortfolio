import { ArrowDown, ArrowRight, Check, GitBranch, RotateCcw } from 'lucide-react';
import type { DiagramType, Language } from '@/data/portfolio';

export function ProjectVisual({ type, language }: { type: DiagramType; language: Language }) {
  const es = language === 'es';
  if (type === 'traceability') return (
    <div className='project-visual visual-trace'>
      <div className='visual-topline'><span>{es ? 'Identidad a través del cambio' : 'Identity through change'}</span><GitBranch size={15} aria-hidden='true' /></div>
      <div className='recipe-flow'>
        <div className='recipe-version'><span>{es ? 'Receta' : 'Recipe'}</span><strong>v.01</strong><small>{es ? 'Versión al iniciar' : 'Version at start'}</small></div>
        <div className='recipe-connection'><span /><ArrowRight size={18} aria-hidden='true' /><span /></div>
        <div className='production-record'><span>{es ? 'Producción' : 'Production'}</span><strong>{es ? 'Lote A' : 'Batch A'}</strong><small><Check size={13} aria-hidden='true' />{es ? 'Conserva v.01' : 'Keeps v.01'}</small></div>
      </div>
      <div className='recipe-later'><span>v.02</span><span>{es ? 'La receta cambia. La historia permanece.' : 'The recipe changes. The history stays.'}</span></div>
    </div>
  );
  if (type === 'factory') return (
    <div className='project-visual visual-factory'>
      <div className='visual-topline'><span>Factory / {es ? 'Control de entrega' : 'Delivery control'}</span><RotateCcw size={15} aria-hidden='true' /></div>
      <div className='factory-stages'>
        {[es ? 'Contexto' : 'Context', es ? 'Implementación' : 'Implementation', es ? 'Revisión' : 'Review'].map((s, i) => <div key={s}><span>0{i + 1}</span><strong>{s}</strong><Check size={14} aria-hidden='true' /></div>)}
        <div className='factory-gate'><span>04</span><strong>QA</strong><span>{es ? 'Verificar' : 'Verify'}</span></div>
      </div>
      <div className='factory-branch'><span><ArrowDown size={13} aria-hidden='true' />{es ? 'Corregir / detener' : 'Correct / stop'}</span><span>{es ? 'Integrar con evidencia' : 'Integrate with evidence'}<ArrowRight size={13} aria-hidden='true' /></span></div>
    </div>
  );
  const finance = type === 'tallynorth' || type === 'finance' || type === 'cipax';
  const labels = finance ? (es ? ['Operaciones', 'Reglas & datos', 'Información útil'] : ['Operations', 'Rules & data', 'Useful information']) : (es ? ['Datos del ERP', 'PHP / SQL', 'React'] : ['ERP data', 'PHP / SQL', 'React']);
  return (
    <div className='project-visual visual-data'>
      <div className='visual-topline'><span>{finance ? (es ? 'El dominio, antes que la interfaz' : 'Domain before interface') : (es ? 'Una fuente de verdad' : 'One source of truth')}</span><span>↗</span></div>
      <div className='data-flow'>{labels.map((label, index) => <div className='data-stage' key={label}><span className='data-icon' aria-hidden='true'>{index === 0 ? '≡' : index === 1 ? '{ }' : '↗'}</span><strong>{label}</strong><small>{index === 0 ? (es ? 'Origen' : 'Source') : index === 1 ? (es ? 'Validar · calcular' : 'Validate · calculate') : (es ? 'Consultar · decidir' : 'Explore · decide')}</small></div>)}</div>
      <div className='visual-baseline'><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
    </div>
  );
}
