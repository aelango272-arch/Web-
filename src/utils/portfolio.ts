import type {
  ProjectCategory,
  ProjectItem,
  SectionId,
  SkillGroup,
  SkillGroupCategory,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterSkills(
  groups: SkillGroup[],
  category: SkillGroupCategory
): SkillGroup[] {
  if (category === 'All') {
    return groups;
  }
  return groups.filter((group) => group.category === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function resolveActiveSection(
  scrollY: number,
  sectionOffsets: Array<{ id: SectionId; top: number }>
): SectionId {
  if (sectionOffsets.length === 0) {
    return 'home';
  }
  const threshold = scrollY + 140;
  let active: SectionId = sectionOffsets[0].id;
  for (const section of sectionOffsets) {
    if (section.top <= threshold) {
      active = section.id;
    }
  }
  return active;
}
