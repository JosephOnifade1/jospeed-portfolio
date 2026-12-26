import { SOLO_BUILDER_ROLE, WORK_INDEX } from './projects.js';

// Directory entries can stand alone or reuse a case study. Keep ownership and
// lifecycle here: a published case study is not evidence of a live product.
export const BUILDS_CARD = '/share/builds.jpg';
export const BUILD_STATUSES = ['Building', 'In Development', 'Live', 'Experiment', 'Paused', 'Archived'];
function fromCase(slug, details) {
  const project = WORK_INDEX.find((item) => item.id === slug);
  if (!project?.caseStudy) throw new Error(`No case study for build: ${slug}`);
  return {
    slug,
    name: project.name,
    description: project.summary,
    category: project.discipline || project.category,
    role: project.role,
    platforms: project.platforms,
    featured: false,
    technologies: project.stack,
    caseStudy: `/case-study/${slug}`,
    repository: project.github,
    website: project.live,
    ...(project.visual?.kind === 'screenshot' && {
      coverImage: project.visual.src,
      coverAlt: project.visual.alt,
      coverCaption: [project.visual.label, project.visual.note].filter(Boolean).join(' · '),
      coverStyle: project.visual.theme,
    }),
    ...details,
  };
}

// Optional: status, website, repository, caseStudy, fieldNote (published blog slug), logo, coverImage,
// coverAlt, coverCaption, coverStyle, technologies. sortOrder is editorial,
// not a claim about launch dates. Add one record; counts and links follow.
export const BUILDS = [
  {
    slug: 'modeleap', name: 'MODELEAP', category: 'Fashion & casting',
    description: 'A fashion modeling and casting platform connecting models, brands and opportunities.',
    role: SOLO_BUILDER_ROLE, status: 'Building', featured: true, sortOrder: 10,
    website: 'https://modeleap.co',
    coverImage: '/projects/builds/casting-study.webp',
    coverAlt: 'An empty director’s chair beside a clothes rail in a sunlit casting studio.',
    coverCaption: 'Casting studio · Illustration', coverStyle: 'full',
  },
  fromCase('quivellox', {
    description: 'An AI knowledge workspace for organizing documents and asking questions with retrieval-augmented generation (RAG).',
    role: 'Founder & Builder', status: 'In Development', featured: true, sortOrder: 20,
  }),
  fromCase('borynx', {
    description: 'A social and professional platform connecting freelancers, clients and work opportunities.',
    status: 'In Development', featured: true, sortOrder: 30,
  }),
  {
    slug: 'crowline', name: 'Crowline', category: 'Job search',
    description: 'Find jobs posted directly by employers, see how each role fits your experience, and apply on the employer’s own site.',
    role: SOLO_BUILDER_ROLE, status: 'Live', featured: true, sortOrder: 35,
    website: 'https://crowline.site', fieldNote: 'crowline-direct-applications',
    coverImage: '/projects/builds/crowline-path.svg',
    coverAlt: 'From an employer’s job listing, through role matching on Crowline, to the employer’s own application page.',
    coverCaption: 'Direct applications · Diagram', coverStyle: 'full',
  },
  fromCase('revive-touch', { category: 'Client project', sortOrder: 40 }),
  // The recorded Fiverr Scout repository is not publicly accessible.
  fromCase('fiverr-scout', { category: 'Freelance research', role: 'Interface & data pipeline developer', repository: null, sortOrder: 50 }),
  fromCase('ai-missed-call', { category: 'Clinic automation', role: 'Workflow developer', sortOrder: 60 }),
  fromCase('ai-client-finder', { category: 'Telegram automation', role: 'Workflow developer', sortOrder: 70 }),
  fromCase('homeplate', { category: 'Food marketplace', role: 'Marketplace developer', sortOrder: 80 }),
  // The legacy Boldcaster link no longer clearly identifies this build.
  fromCase('ai-strategy-coach', { category: 'Conversational AI', role: 'Interface & AI integration developer', website: null, sortOrder: 90 }),
].sort((a, b) => a.sortOrder - b.sortOrder);

export const FEATURED_BUILDS = BUILDS.filter((build) => build.featured);
export const OTHER_BUILDS = BUILDS.filter((build) => !build.featured);
export const SOLO_BUILT_VENTURES = FEATURED_BUILDS.filter((build) => build.role === SOLO_BUILDER_ROLE);
export const soloVentureNames = new Intl.ListFormat('en').format(SOLO_BUILT_VENTURES.map(({ name }) => name));
