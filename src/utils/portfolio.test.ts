import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import {
  filterProjects,
  filterSkills,
  resolveActiveSection,
  validateContactForm,
} from './portfolio';

test('filterProjects returns all projects when category is All', () => {
  const result = filterProjects(PROJECTS, 'All');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjects filters strictly by selected category', () => {
  const layoutSystems = filterProjects(PROJECTS, 'Layout Systems');
  assert.equal(layoutSystems.length, 1);
  assert.equal(layoutSystems[0].id, 'architectural-monograph');

  const webApps = filterProjects(PROJECTS, 'Web Apps');
  assert.equal(webApps.length, 2);
  assert.ok(webApps.every((item) => item.category === 'Web Apps'));
});

test('filterSkills returns matching groups for Frontend and Tools & Workflow', () => {
  const all = filterSkills(SKILL_GROUPS, 'All');
  assert.equal(all.length, 4);

  const frontend = filterSkills(SKILL_GROUPS, 'Frontend');
  assert.equal(frontend.length, 3);
  assert.ok(frontend.every((g) => g.category === 'Frontend'));

  const tools = filterSkills(SKILL_GROUPS, 'Tools & Workflow');
  assert.equal(tools.length, 1);
  assert.equal(tools[0].id, 'tools-workflow');
});

test('validateContactForm rejects empty and malformed inputs', () => {
  const empty = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(empty.isValid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.subject);
  assert.ok(empty.errors.message);

  const badEmail = validateContactForm({
    name: 'Ananya',
    email: 'not-an-email',
    subject: 'Portfolio Inquiry',
    message: 'Hello Rohan, let us collaborate on a responsive site.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateContactForm accepts valid contact payload', () => {
  const valid = validateContactForm({
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    subject: 'Frontend Collaboration',
    message: 'Looking for someone skilled in HTML5, CSS3 Flexbox and Grid.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('resolveActiveSection picks the deepest section above scroll threshold', () => {
  const offsets = [
    { id: 'home' as const, top: 0 },
    { id: 'about' as const, top: 720 },
    { id: 'education' as const, top: 1400 },
    { id: 'skills' as const, top: 2100 },
    { id: 'projects' as const, top: 2800 },
    { id: 'contact' as const, top: 3600 },
  ];

  assert.equal(resolveActiveSection(0, offsets), 'home');
  assert.equal(resolveActiveSection(620, offsets), 'about');
  assert.equal(resolveActiveSection(2000, offsets), 'skills');
  assert.equal(resolveActiveSection(3550, offsets), 'contact');
});
