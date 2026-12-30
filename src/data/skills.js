/**
 * Honest skill grouping — strictly no fake percentages, ratings, or progress bars.
 */
export const skillGroups = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    description: 'Core programming languages used across coursework, desktop tools, and web builds.',
    items: [
      { name: 'C', note: 'Level 3 completed', group: 'core' },
      { name: 'Python', note: '', group: 'core' },
      { name: 'Java', note: '', group: 'core' },
      { name: 'JavaScript', note: '', group: 'core' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    description: 'Web fundamentals paired with the active modern stack powering this portfolio.',
    items: [
      { name: 'HTML', note: '', group: 'core' },
      { name: 'CSS', note: '', group: 'core' },
      { name: 'JavaScript', note: '', group: 'core' },
      { name: 'React', note: 'Active / Portfolio Stack', group: 'portfolio-stack' },
      { name: 'Vite', note: 'Active / Portfolio Stack', group: 'portfolio-stack' },
      { name: 'Tailwind CSS', note: 'Active / Portfolio Stack', group: 'portfolio-stack' },
      { name: 'Three.js', note: 'Active / Portfolio Stack', group: 'portfolio-stack' },
      { name: 'GSAP', note: 'Active / Portfolio Stack', group: 'portfolio-stack' },
      { name: 'Framer Motion', note: 'Active / Portfolio Stack', group: 'portfolio-stack' },
    ],
  },
  {
    id: 'backend-cloud',
    index: '03',
    title: 'Backend & Cloud',
    description: 'Serverless APIs, authentication, REST integrations, and cloud deployment platforms.',
    items: [
      { name: 'Vercel Serverless Functions', note: '', group: 'core' },
      { name: 'REST API Integration', note: '', group: 'core' },
      { name: 'Google OAuth', note: '', group: 'core' },
      { name: 'GitHub', note: '', group: 'core' },
      { name: 'Vercel', note: '', group: 'core' },
      { name: 'Netlify', note: '', group: 'core' },
      { name: 'Render', note: '', group: 'core' },
    ],
  },
  {
    id: 'ai-prompt',
    index: '04',
    title: 'AI & Prompt Engineering',
    description: 'Applying LLM APIs to real workflows such as OCR, voice assistance, and automation.',
    items: [
      {
        name: 'Google Gemini API integration',
        note: 'OCR, voice assistance, code/text automation',
        group: 'core',
      },
      { name: 'Prompt Engineering', note: '', group: 'core' },
    ],
  },
  {
    id: 'database-tools',
    index: '05',
    title: 'Database & Dev Tools',
    description: 'Cloud database persistence and everyday development environment tooling.',
    items: [
      { name: 'MongoDB Atlas', note: '', group: 'core' },
      { name: 'VS Code', note: '', group: 'core' },
      { name: 'PowerShell', note: '', group: 'core' },
    ],
  },
]

export const allSkillNames = Array.from(
  new Set(skillGroups.flatMap((group) => group.items.map((item) => item.name)))
)
