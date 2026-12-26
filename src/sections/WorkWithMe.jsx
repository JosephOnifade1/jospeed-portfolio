import { Link, useLinkClickHandler } from 'react-router-dom';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { SELECTED_WORK } from '../data/projects.js';

function ServiceSample({ project }) {
  const { id, name, discipline, sample } = project;
  const casePath = `/case-study/${id}`;
  // The plain href leads to the case-specific inquiry, including its native
  // POST form without JS. A regular click can go straight to the homepage form.
  const discuss = useLinkClickHandler('/#contact', { state: { briefProject: id } });
  return (
    <article id={`service-${id}`} className="service-sample" aria-labelledby={`question-${id}`}>
      <p className="quiet-label">{discipline} <span aria-hidden="true">/</span> {name}</p>
      <h3 id={`question-${id}`} data-section-title tabIndex={-1}>{sample.clientQuestion}</h3>
      <Link className="text-link" to={casePath + sample.hash} state={{ entry: 'work_with_me' }}>
        {sample.clientDemo} <ArrowDownRight size={16} aria-hidden="true" />
      </Link>
      <a
        className="text-link service-discuss"
        href={`${casePath}#case-inquiry`}
        onClick={discuss}
        aria-label={`Discuss a similar project: ${name}`}
      >
        Discuss a similar project
        <ArrowRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

export default function WorkWithMe() {
  return (
    <section id="work-with-me" className="folio-section services-section" aria-labelledby="services-title">
      <div className="wrap service-board">
        <header>
          <div className="folio-kicker">04 / Client projects</div>
          <h2 id="services-title" className="support-title" data-section-title tabIndex={-1}>Work with me.</h2>
          <p className="support-copy">Try a small part of the work before you write a brief. Both demos use sample data.</p>
        </header>
        {SELECTED_WORK.filter((project) => project.sample?.clientQuestion).map((project) => (
          <ServiceSample key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
