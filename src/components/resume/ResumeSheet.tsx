import type { ResumeData, ResumeLink } from '@/data/resume';

function TextLink({ link }: { link: ResumeLink }) {
  return <a href={link.href}>{link.text}</a>;
}

export function ResumeSheet({ data, photo = '/me.jpg' }: { data: ResumeData; photo?: string }) {
  return (
    <article className="cv-sheet" aria-label={`${data.name} - ${data.headline}`}>
      <div className="cv-content">
        <header className="cv-header">
          <div>
            <h1>{data.name}</h1>
            <p className="cv-headline">{data.headline}</p>
            <div className="cv-contact">
              <span>{data.location}</span>
              {data.contact.map(link => <TextLink key={link.label} link={link} />)}
            </div>
          </div>
          {/* A native image keeps the same embedded asset in standalone HTML and PDF. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cv-photo" src={photo} alt={data.name} width="128" height="128" />
        </header>

        <section aria-labelledby="cv-summary">
          <h2 id="cv-summary">{data.labels.summary}</h2>
          <p>{data.summary}</p>
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills">{data.labels.skills}</h2>
          <ul className="cv-skills">
            {data.skills.map(group => (
              <li key={group.label}><strong>{group.label}</strong> · {group.items.join(', ')}</li>
            ))}
            <li>
              <strong>{data.languages.label}</strong> · {data.languages.items.join(', ')} ·{' '}
              <a href={data.languages.certificateHref}>{data.languages.certificate}</a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="cv-experience">
          <h2 id="cv-experience">{data.labels.experience}</h2>
          <div className="cv-entries">
            {data.experience.map(entry => (
              <section className="cv-entry" key={entry.company}>
                <h3><strong>{entry.company}</strong>, {entry.role}</h3>
                <p className="cv-period">{entry.period}</p>
                <ul>{entry.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="cv-projects">
          <h2 id="cv-projects">{data.labels.project}</h2>
          <div className="cv-entries">
            {data.projects.map(project => (
              <section className="cv-entry" key={project.name}>
                <h3><strong>{project.name}</strong><span className="cv-project-status"> · {project.status}</span></h3>
                {project.bullets.map(bullet => <p key={bullet}>{bullet}</p>)}
                {project.links.length > 0 && (
                  <p className="cv-project-links">
                    {project.links.map(link => <TextLink key={link.label} link={link} />)}
                  </p>
                )}
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="cv-education">
          <h2 id="cv-education">{data.labels.education}</h2>
          <p><strong>{data.education.degree}</strong> · {data.education.period}</p>
          <p>{data.education.institution}</p>
        </section>
      </div>
    </article>
  );
}
