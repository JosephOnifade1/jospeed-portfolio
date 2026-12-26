import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { BUILDS, BUILD_STATUSES, FEATURED_BUILDS, OTHER_BUILDS } from '../src/data/builds.js';
import { WORK_INDEX } from '../src/data/projects.js';

const bySlug = (slug) => BUILDS.find((item) => item.slug === slug);

test('the directory indexes every case exactly once, alongside standalone ventures', () => {
  const slugs = BUILDS.map(({ slug }) => slug);
  assert.equal(new Set(slugs).size, slugs.length);
  const caseURLs = WORK_INDEX.map(({ id }) => `/case-study/${id}`);
  assert.deepEqual(BUILDS.flatMap((b) => b.caseStudy || []).sort(), caseURLs.sort());
  assert.equal(bySlug('modeleap').caseStudy, undefined);
  assert.equal(FEATURED_BUILDS.length + OTHER_BUILDS.length, BUILDS.length);
  for (const group of [FEATURED_BUILDS, OTHER_BUILDS]) {
    const order = group.map((b) => b.sortOrder);
    assert.deepEqual(order, [...order].sort((a, b) => a - b));
  }
});

test('ownership and lifecycle are separate from publication of the case studies', () => {
  for (const [slug, status] of [['modeleap', 'Building'], ['quivellox', 'In Development'], ['borynx', 'In Development']]) {
    const venture = bySlug(slug);
    assert.ok(venture.featured);
    assert.equal(venture.role, 'Founder & Builder');
    assert.equal(venture.status, status);
  }
  const clientWork = bySlug('revive-touch');
  assert.equal(clientWork.category, 'Client project');
  assert.equal(clientWork.featured, false);
  assert.equal(clientWork.role, 'Solo full-stack developer');
  assert.deepEqual(clientWork.technologies, ['React Native', 'Expo', 'Convex', 'TypeScript']);
});

test('each entry has readable facts, a stable fragment and only known link or media types', () => {
  for (const b of BUILDS) {
    assert.match(b.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const key of ['name', 'category', 'description']) assert.ok(b[key]?.trim(), `${b.slug}: ${key}`);
    assert.ok(Number.isFinite(b.sortOrder));
    if (b.status) assert.ok(BUILD_STATUSES.includes(b.status), `${b.slug}: ${b.status}`);
    for (const url of [b.website, b.repository].filter(Boolean)) assert.equal(new URL(url).protocol, 'https:');
    for (const asset of [b.coverImage, b.logo].filter(Boolean)) {
      assert.ok(asset.startsWith('/') && fs.existsSync(path.join('public', asset)), `${b.slug}: ${asset}`);
    }
    if (b.coverImage) assert.ok(b.coverAlt && b.coverCaption, `${b.slug}: describe the cover and its source`);
  }
});
