import type { Language } from '@/data/portfolio';

/** Editorial illustrations of documented concepts, not product screenshots or measured results. */
export function ExperienceArtwork({ index, language }: { index: number; language: Language }) {
  const es = language === 'es';
  return <figure className={`experience-art experience-art-${index}`}>
    {index === 0 && <div className='batch-story'>
      <span className='art-overline'>{es ? 'Una decisión de diseño' : 'A design decision'}</span>
      <div className='batch-seal'><span>{es ? 'LOTE' : 'BATCH'}</span><strong>A</strong><span>{es ? 'Origen conservado' : 'Origin preserved'}</span></div>
      <div className='batch-path'><span>{es ? 'Receta' : 'Recipe'} <b>v1</b></span><i aria-hidden='true'>→</i><span>{es ? 'Producción' : 'Production'}</span><i aria-hidden='true'>→</i><span>{es ? 'Stock' : 'Stock'}</span></div>
      <p>{es ? 'La receta cambia. La historia del lote, no.' : 'The recipe changes. The batch history stays.'}</p>
    </div>}
    {index === 1 && <div className='data-story'>
      <span className='art-overline'>{es ? 'Del sistema a la pantalla' : 'From system to screen'}</span>
      <div className='data-source'><strong>ERP</strong><span>PHP / SQL</span></div>
      <div className='data-bridge'><span>{es ? 'Agrupar · Calcular · Validar' : 'Aggregate · Calculate · Validate'}</span><i aria-hidden='true'>↓</i></div>
      <div className='data-destination'><strong>React</strong><span>{es ? 'Información lista para consultar' : 'Information ready to explore'}</span></div>
    </div>}
    {index === 2 && <div className='domain-story'>
      <span className='art-overline'>Laravel / Full stack</span>
      {(es ? ['Finanzas', 'Eventos', 'Comunidad'] : ['Finance', 'Events', 'Community']).map((name, i) => <div key={name}><small>0{i + 1}</small><strong>{name}</strong><span aria-hidden='true'>↗</span></div>)}
      <p>{es ? 'Datos → Reglas → Permisos → Interfaces' : 'Data → Rules → Permissions → Interfaces'}</p>
    </div>}
    {index === 3 && <div className='future-story'>
      <span className='art-overline'>TallyNorth / {es ? 'Finanzas personales' : 'Personal finance'}</span>
      <div className='future-word'>{es ? 'Hoy' : 'Today'}<span aria-hidden='true'>↗</span><em>{es ? 'Mañana' : 'Tomorrow'}</em></div>
      <div className='future-horizon'><span>{es ? 'Cuentas' : 'Accounts'}</span><span>{es ? 'Cuotas' : 'Installments'}</span><span>{es ? 'Proyección' : 'Forecast'}</span></div>
      <p>{es ? 'Una vista que conecta movimientos y decisiones futuras.' : 'A view connecting transactions and future decisions.'}</p>
    </div>}
    <figcaption>{es ? 'Ilustración conceptual' : 'Conceptual illustration'}</figcaption>
  </figure>;
}
