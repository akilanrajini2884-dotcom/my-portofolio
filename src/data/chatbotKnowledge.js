import { experience } from './experience.js'
import { getConfiguredLinks, profile } from './profile.js'
import { featuredProjects, projects } from './projects.js'
import { skillGroups } from './skills.js'

/**
 * Derived directly from src/data/* so the AI chatbot and interactive helpers
 * stay grounded in the single source of truth with zero fabricated claims.
 */
const configuredLinks = getConfiguredLinks()

export const chatbotMeta = {
  assistantName: `${profile.shortName} AI`,
  greeting: `Hi — I can answer questions about ${profile.name}'s verified skills, projects, hackathons, internship, and coursework.`,
  fallbackResponse: `I only have verified portfolio information for ${profile.name} (education, skills, projects, hackathons, internship, and certifications). Try asking about RupeePilot, skills, hackathons, or education.`,
  unconfiguredContactNote:
    'Direct email, GitHub, and LinkedIn links are not yet published in this portfolio.',
}

export const suggestedPrompts = [
  'Who is AKILAN R?',
  'What are the core 4 projects?',
  'What is the tech stack?',
  'Tell me about hackathons & internship',
  'How can I contact AKILAN?',
]

export const knowledgeBase = [
  {
    id: 'identity',
    keywords: ['who', 'about', 'akilan', 'education', 'college', 'location', 'study', 'degree'],
    answer: `${profile.name} is a ${profile.education.degree} (${profile.education.year}) student at ${profile.education.college} in ${profile.location}. Roles: ${profile.role}.`,
  },
  {
    id: 'skills',
    keywords: ['skill', 'stack', 'tech', 'language', 'frontend', 'backend', 'ai', 'database', 'tool'],
    answer: skillGroups
      .map(
        (group) =>
          `${group.title}: ${group.items
            .map((item) => (item.note ? `${item.name} (${item.note})` : item.name))
            .join(', ')}`
      )
      .join(' | '),
  },
  {
    id: 'featured-projects',
    keywords: ['project', 'portfolio', 'featured', 'core', 'build', 'work'],
    answer: `Core featured projects: ${featuredProjects
      .map((p) => `${p.title} (${p.category})`)
      .join(', ')}. Additional prototypes/projects include: ${projects
      .filter((p) => !p.featured)
      .map((p) => p.title)
      .join(', ')}.`,
  },
  ...projects.map((project) => ({
    id: `project-${project.slug}`,
    keywords: [
      project.slug,
      project.title.toLowerCase(),
      ...(project.altTitle ? [project.altTitle.toLowerCase()] : []),
    ],
    answer: `${project.title} (${project.category}, ${project.status}): ${project.tagline} Stack: ${project.techStack.join(', ')}.`,
  })),
  {
    id: 'hackathons',
    keywords: ['hackathon', 'sih', 'foxer', 'avsec', 'coarena', 'nexbuildon', 'codevita'],
    answer: experience.hackathons
      .map(
        (h) =>
          `${h.title} — ${h.status}${h.date ? ` (${h.date})` : ''}${h.detail ? `: ${h.detail}` : ''}`
      )
      .join(' | '),
  },
  {
    id: 'internship',
    keywords: ['intern', 'internship', 'marcello', 'experience', 'workshop', 'bannari'],
    answer: `Internship: ${experience.internships
      .map((i) => `${i.role} at ${i.organization}, ${i.location} (${i.credential})`)
      .join(', ')}. Program: ${experience.programs
      .map((p) => `${p.title} at ${p.organization} (${p.date} — ${p.topics.join(', ')})`)
      .join(', ')}.`,
  },
  {
    id: 'certifications',
    keywords: ['cert', 'certificate', 'nptel', 'uniathena', 'ibm', 'tryhackme', 'course'],
    answer: `Certifications & Coursework: ${experience.certifications
      .map((c) => `${c.provider} — ${c.title}`)
      .join('; ')}. Learner accounts: ${experience.learningPlatforms
      .map((l) => l.name)
      .join(', ')}.`,
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'github', 'linkedin', 'social', 'reach', 'hire'],
    answer:
      configuredLinks.length > 0
        ? `Verified contact links: ${configuredLinks
            .map((link) => `${link.label}: ${link.value}`)
            .join(', ')}.`
        : chatbotMeta.unconfiguredContactNote,
  },
]
