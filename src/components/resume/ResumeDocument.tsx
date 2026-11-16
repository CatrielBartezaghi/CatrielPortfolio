import type { ResumeData } from '@/data/resume';
import { ResumeSheet } from './ResumeSheet';
import './resume.css';

export function ResumeDocument({ data }: { data: ResumeData }) {
  const filename = data.language === 'es' ? 'catriel-bartezaghi-resume-es' : 'catriel-bartezaghi-resume';
  return (
    <div className="cv-root">
      <nav className="cv-toolbar" aria-label={data.language === 'es' ? 'Opciones del CV' : 'Resume options'}>
        <a href={`/${data.language}`}>{data.language === 'es' ? 'Volver al portfolio' : 'Back to portfolio'}</a>
        <a href={`/${filename}.html`}>HTML</a>
        <a href={`/${filename}.pdf`} download>{data.language === 'es' ? 'Descargar PDF' : 'Download PDF'}</a>
      </nav>
      <ResumeSheet data={data} />
    </div>
  );
}
