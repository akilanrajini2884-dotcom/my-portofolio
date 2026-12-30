/**
 * Single source of truth for AKILAN R's verified identity and navigation.
 * Leave unverified external links empty until confirmed so the UI gracefully
 * hides or disables them instead of rendering broken or fabricated URLs.
 */
export const profile = {
  name: 'AKILAN R',
  shortName: 'AKILAN',
  initials: 'AR',
  role: 'Software Developer | AI Enthusiast | Full Stack Developer',
  roles: [
    'Software Developer',
    'AI Enthusiast',
    'Full Stack Developer',
  ],
  tagline:
    'Building full-stack web applications, practical desktop tools, and AI-assisted software systems with clean engineering.',
  bio: 'B.Tech Information Technology (2nd Year) student at AVS Engineering College (Autonomous), Salem. Focused on full-stack web development, Python tooling, and Google Gemini API integrations.',
  education: {
    degree: 'B.Tech – Information Technology',
    year: '2nd Year',
    college: 'AVS Engineering College (Autonomous)',
    location: 'Salem, Tamil Nadu, India',
  },
  location: 'Salem, Tamil Nadu, India',
  statusLabel: 'B.Tech IT · 2nd Year',
  // Dramatic crimson-blazer portrait for Hero centerpiece
  heroPhoto: '/images/profile/akilan-hero.jpg',
  heroPhotoAlt: 'AKILAN R - Software Developer and Full Stack Developer in crimson blazer',
  // Formal portrait for AboutSection, ResumeSection, and ResumePage
  photo: '/images/profile/akilan-profile.jpg',
  photoAlt: 'AKILAN R - Software Developer and Full Stack Developer',
  // Toggle to false to generate a photo-free ATS version of /resume
  showPhotoOnResume: true,
  developerJourney: [
    'Built core programming foundations in C (Level 3 completed), Python, Java, and JavaScript.',
    'Developed practical software ranging from a Python Tkinter desktop billing tool (RigKit) to full-stack web apps using MongoDB Atlas, Vercel Serverless Functions, and Google OAuth.',
    'Applied Google Gemini API integration and prompt engineering to OCR, voice assistance, and AI assistant prototypes.',
    'Completed an AI Internship at Marcello Tech, Trichy, and participated in hackathons including SIH 2026 (Team FOXER) and AVSEC Internal Hackathon.',
  ],
  careerObjectives: [
    'Grow into a strong full-stack software developer capable of architecting reliable, user-centered web applications end to end.',
    'Deepen practical experience in applied AI engineering, API integrations, and responsible software automation.',
    'Contribute to real-world engineering teams through internships, hackathons, and collaborative builds.',
  ],

  // TODO: Provide verified contact & profile links below.
  email: '', // TODO: Add verified email address (e.g. 'name@example.com')
  githubUsername: 'akilanrajini2884-dotcom',
  githubUrl: 'https://github.com/akilanrajini2884-dotcom',
  linkedinUrl: '', // TODO: Add full verified LinkedIn profile URL
  socials: [], // TODO: Add verified social items: { label: '', url: '', handle: '' }
  resumePdfUrl: '/resume/AKILAN_R_Resume.pdf', // Place actual PDF at public/resume/AKILAN_R_Resume.pdf; UI verifies content-type before showing Download PDF
  siteUrl: '', // TODO: Set deployed site URL for canonical/Open Graph tags
}

export const navLinks = [
  { id: 'about', index: '01', label: 'About', href: '/#about' },
  { id: 'skills', index: '02', label: 'Skills', href: '/#skills' },
  { id: 'projects', index: '03', label: 'Projects', href: '/#projects' },
  { id: 'achievements', index: '04', label: 'Achievements', href: '/#achievements' },
  { id: 'resume', index: '05', label: 'Resume', href: '/#resume' },
  { id: 'contact', index: '06', label: 'Contact', href: '/#contact' },
]

export function getGithubUrl(username = profile.githubUsername) {
  const trimmed = typeof username === 'string' ? username.trim() : ''
  if (trimmed) return `https://github.com/${trimmed}`
  return (profile.githubUrl || '').trim()
}

export function getConfiguredLinks() {
  const githubUrl = getGithubUrl()
  const items = []

  if (profile.email.trim()) {
    items.push({
      id: 'email',
      label: 'Email',
      value: profile.email.trim(),
      href: `mailto:${profile.email.trim()}`,
      external: false,
    })
  }

  if (githubUrl) {
    items.push({
      id: 'github',
      label: 'GitHub',
      value: `@${profile.githubUsername.trim()}`,
      href: githubUrl,
      external: true,
    })
  }

  if (profile.linkedinUrl.trim()) {
    items.push({
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'LinkedIn Profile',
      href: profile.linkedinUrl.trim(),
      external: true,
    })
  }

  for (const social of profile.socials) {
    if (social && social.url && social.url.trim()) {
      items.push({
        id: social.label.toLowerCase().replace(/\s+/g, '-'),
        label: social.label,
        value: social.handle || social.label,
        href: social.url.trim(),
        external: true,
      })
    }
  }

  return items
}
