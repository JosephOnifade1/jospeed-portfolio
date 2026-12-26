import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { BUILDS, FEATURED_BUILDS, OTHER_BUILDS, soloVentureNames } from '../data/builds.js';
import { profile } from '../data/profile.js';
import { getPostBySlug } from '../utils/blog.js';
import '../styles/builds.css';

const folio = (number) => String(number).padStart(2, '0');

function BuildLinks({ build }) {
  const { name, website, caseStudy, repository } = build;
  const note = build.fieldNote && getPostBySlug(build.fieldNote);
  const domain = website && new URL(website).hostname;
  const destinations = [
    website && { href: website, label: `Visit ${name}`, accessible: `Visit ${name} at ${domain}` },
    caseStudy && { href: caseStudy, label: 'Case study', accessible: `Read the ${name} case study`, internal: true },
    note && { href: `/blog/${note.slug}`, label: note.title, accessible: note.title, internal: true },
    repository && { href: repository, label: 'Repository', accessible: `${name} repository` },
  ].filter(Boolean);
  if (!destinations.length) return null;
  return (
    <div className="build-links">
      {destinations.map(({ href, internal, label, accessible }, i) => {
        const className = i === 0 ? 'build-primary' : 'build-secondary';
        return internal ? (
          <Link key={href} to={href} state={{ entry: 'builds' }} className={className} aria-label={accessible}>
            {label} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        ) : (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={className}
            aria-label={`${accessible} (opens in a new tab)`}>
            {label} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function Stage({ status }) {
  return (
    <span className="build-stage" data-stage={status}>
      {status || 'Status not listed'}
    </span>
  );
}

function Identity({ build }) {
  return (
    <h3 id={`name-${build.slug}`} tabIndex={-1} data-section-title>
      {build.logo && <img src={build.logo} alt="" width="28" height="28" />}
      {build.name}
    </h3>
  );
}

function FeaturedVenture({ build, number }) {
  return (
    <article className="venture-entry" id={build.slug} aria-labelledby={`name-${build.slug}`}>
      <div className="venture-heading">
        <div className="venture-meta">
          <span className="index-label">{build.category}</span>
          <Stage status={build.status} />
        </div>
        <Identity build={build} />
      </div>
      {build.coverImage && (
        <figure className="build-cover" data-style={build.coverStyle}>
          <div className="build-mat"><img src={build.coverImage} alt={build.coverAlt || ''} decoding="async" /></div>
          <figcaption><span>Fig. {folio(number)}</span>{build.coverCaption}</figcaption>
        </figure>
      )}
      <p className="venture-description">{build.description}</p>
      <dl className="venture-facts">
        {build.role && <div><dt>Role</dt><dd>{build.role}</dd></div>}
        {build.technologies?.length > 0 && (
          <div><dt>Stack</dt><dd>{build.technologies.join(' · ')}</dd></div>
        )}
      </dl>
      <BuildLinks build={build} />
    </article>
  );
}

function ProjectEntry({ build, number }) {
  return (
    <article className="register-entry" id={build.slug} aria-labelledby={`name-${build.slug}`}>
      <span className="register-number" aria-hidden="true">{folio(number)}</span>
      <div className="register-name">
        <span className="index-label">{build.category}</span>
        <Identity build={build} />
        {build.role && <p className="register-role">{[build.role, build.platforms].filter(Boolean).join(' · ')}</p>}
      </div>
      <div className="register-detail">
        <p>{build.description}</p>
        {build.technologies?.length > 0 && <p className="register-stack">{build.technologies.join(' · ')}</p>}
      </div>
      <div className="register-end"><Stage status={build.status} /><BuildLinks build={build} /></div>
    </article>
  );
}

export default function Builds() {
  return (
    <>
      <Navbar />
      <main className="builds-page" aria-labelledby="builds-title">
        <header className="builds-mast">
          <div className="wrap">
            <div className="builds-running-head index-label">
              <span>Founder directory</span><span>{folio(BUILDS.length)} entries</span>
            </div>
            <div className="builds-intro">
              <div>
                <h1 id="builds-title" data-route-title tabIndex={-1}>Things I'm <em>building.</em></h1>
                <p>Startups, products, experiments and ideas I'm turning into reality.</p>
                <div className="builds-byline">
                  <img src="/projects/builds/author.webp" width="32" height="32" alt="" />
                  <div><strong>{profile.name}</strong><span>Independent founder &amp; builder</span></div>
                </div>
              </div>
              <nav className="builds-contents" aria-label="In this directory">
                <span className="index-label">In this directory</span>
                <Link to="#ventures">Featured ventures <small>{folio(FEATURED_BUILDS.length)}</small><ArrowDownRight size={16} aria-hidden="true" /></Link>
                <Link to="#projects-and-experiments">Projects &amp; experiments <small>{folio(OTHER_BUILDS.length)}</small><ArrowDownRight size={16} aria-hidden="true" /></Link>
              </nav>
            </div>
          </div>
        </header>
        <div className="wrap builds-sheets">
          <section id="ventures" aria-labelledby="ventures-title" className="build-section">
            <div className="build-section-heading">
              <div><span className="index-label">01 / Founder-led</span>
                <h2 id="ventures-title" data-section-title tabIndex={-1}>Featured ventures</h2>
              </div>
              {soloVentureNames && <p>I’m the founder and solo builder of {soloVentureNames}.</p>}
            </div>
            <ul className="venture-shelf">
              {FEATURED_BUILDS.map((build, i) => (
                <li key={build.slug}><FeaturedVenture build={build} number={i + 1} /></li>
              ))}
            </ul>
          </section>
          <section id="projects-and-experiments" aria-labelledby="other-builds-title" className="build-section">
            <div className="build-section-heading">
              <div><span className="index-label">02 / Project register</span>
                <h2 id="other-builds-title" data-section-title tabIndex={-1}>Other Projects &amp; Experiments</h2>
              </div>
              <p>More products, client work and software experiments. Release status is noted where confirmed.</p>
            </div>
            <ul className="project-register">
              {OTHER_BUILDS.map((build, i) => (
                <li key={build.slug}><ProjectEntry build={build} number={FEATURED_BUILDS.length + i + 1} /></li>
              ))}
            </ul>
          </section>
          <aside className="builds-notebook" aria-labelledby="build-notes-title">
            <div>
              <span className="index-label">From my notebook</span>
              <h2 id="build-notes-title">The decisions behind the builds.</h2>
              <p>I write about the details: when a slot becomes a booking, and what an AI citation actually proves.</p>
            </div>
            <Link to="/blog">Read the field notes <ArrowRight size={17} aria-hidden="true" /></Link>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
