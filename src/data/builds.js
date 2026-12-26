import { WORK_INDEX } from './projects.js';

// Directory entries can stand alone or reuse a case study. Keep ownership and
// lifecycle here: a published case study is not evidence of a live product.
export const BUILDS_CARD = '/share/builds.jpg';
export const BUILD_STATUSES = ['Building', 'In Development', 'Live', 'Experiment', 'Paused', 'Archived'];
const founder = 'Founder & Builder';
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

// Optional: status, website, repository, caseStudy, logo, coverImage,
// coverAlt, coverCaption, coverStyle, technologies. sortOrder is editorial,
// not a claim about launch dates. Add one record; counts and links follow.
export const BUILDS = [
  {
    slug: 'modeleap', name: 'MODELEAP', category: 'Fashion & casting',
    description: 'A fashion modeling and casting platform connecting models, brands and opportunities.',
    role: founder, status: 'Building', featured: true, sortOrder: 10,
    website: 'https://modeleap.co',
    coverImage: '/projects/builds/casting-study.webp',
    coverAlt: 'An empty director’s chair beside a clothes rail in a sunlit casting studio.',
    coverCaption: 'Casting studio · Illustration', coverStyle: 'photo',
  },
  fromCase('quivellox', {
    description: 'An AI knowledge workspace for organizing documents and asking questions with retrieval-augmented generation (RAG).',
    role: founder, status: 'In Development', featured: true, sortOrder: 20,
  }),
  fromCase('borynx', {
    description: 'A social and professional platform connecting freelancers, clients and work opportunities.',
    role: founder, status: 'In Development', featured: true, sortOrder: 30,
  }),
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
