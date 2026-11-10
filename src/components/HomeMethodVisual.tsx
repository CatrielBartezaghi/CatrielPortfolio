import type { Language } from '@/data/portfolio';

export function HomeMethodVisual({ language }: { language: Language }) {
  const es = language === 'es';
  return (
    <figure className='editorial-method-figure'>
      <svg viewBox='0 0 600 400' fill='none' aria-hidden='true'>
        <path className='method-orbit-outer' d='M300 45C445 45 553 117 553 206S445 367 300 367S47 295 47 206S155 45 300 45Z' />
        <path className='method-orbit-inner' d='M300 85C419 85 511 138 511 206S419 327 300 327S89 274 89 206S181 85 300 85Z' />
        <path className='method-orbit-signal' d='M300 45C445 45 553 117 553 206S445 367 300 367S47 295 47 206S155 45 300 45Z' pathLength='100' />
        <path className='method-orbit-axis' d='M300 35V373M37 206H563' />
        <circle cx='300' cy='45' r='5' /><circle cx='553' cy='206' r='5' /><circle cx='300' cy='367' r='5' />
      </svg>
      <div className='method-orbit-center'><span>{es ? 'La dirección' : 'Direction'}</span><strong>{es ? 'Criterio' : 'Human'}<em>{es ? 'humano.' : 'judgment.'}</em></strong></div>
      <div className='method-orbit-label method-orbit-label--top'><small>01 / {es ? 'Definir' : 'Define'}</small><span>{es ? 'Dar contexto' : 'Give context'}</span></div>
      <div className='method-orbit-label method-orbit-label--right'><small>02 / {es ? 'Desarrollar' : 'Build'}</small><span>{es ? 'Delegar a agentes' : 'Delegate to agents'}</span></div>
      <div className='method-orbit-label method-orbit-label--bottom'><small>03 / {es ? 'Validar' : 'Validate'}</small><span>{es ? 'Revisar y volver' : 'Review and revisit'}</span></div>
      <figcaption>{es ? 'Preguntar. Ajustar. Volver a comprobar.' : 'Ask. Adjust. Verify again.'}</figcaption>
    </figure>
  );
}
