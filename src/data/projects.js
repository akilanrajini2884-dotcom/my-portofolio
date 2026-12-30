/**
 * Centralized project catalog and case-study schema.
 *
 * Schema:
 * - slug: unique URL identifier (/projects/:slug)
 * - title: display name
 * - tagline: concise one-line summary
 * - category: filtering label
 * - status: honest build stage
 * - featured: true for Core 4 homepage showcase; false for "All / More"
 * - problem, solution, techStack, features, screenshots, architectureSteps
 * - repoUrl, liveUrl: kept empty until verified URLs are supplied
 */
export const projects = [
  {
    // NOTE: Display name can be toggled between 'RupeePilot' and 'RepeePilot AI'.
    slug: 'rupeepilot',
    title: 'RupeePilot',
    altTitle: 'RepeePilot AI',
    tagline:
      'Full-stack personal finance planning agent with multi-language support and voice-assisted query logging.',
    category: 'Full-Stack & AI',
    status: 'Active Build', // TODO: Confirm final status (Active Build / Prototype / Deployed)
    featured: true,
    year: '', // TODO: Add verified build year/date
    problem:
      'Tracking personal expenses and financial queries consistently is harder when interfaces are limited to one language and rely strictly on manual form entry.',
    solution:
      'A full-stack personal finance planning agent combining MongoDB Atlas persistence, Vercel Serverless Functions, Google OAuth authentication, multi-language support, and voice-assisted query logging.',
    techStack: [
      'MongoDB Atlas',
      'Vercel Serverless Functions',
      'Google OAuth',
      'JavaScript',
      'REST API Integration',
    ],
    features: [
      'Google OAuth sign-in flow',
      'Multi-language user support',
      'Voice-assisted query logging',
      'Serverless backend endpoints on Vercel',
      'Cloud data storage with MongoDB Atlas',
    ],
    screenshots: [], // TODO: Add verified screenshot paths in /images/projects/rupeepilot/
    architectureSteps: [
      'Web Interface & Voice Query Input',
      'Google OAuth Authentication Layer',
      'Vercel Serverless Functions (API)',
      'MongoDB Atlas Cloud Database',
    ],
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add verified live deployment URL
  },
  {
    slug: 'rigkit-billing-software',
    title: 'RigKit Billing Software',
    tagline:
      'Python Tkinter desktop billing application with customer, product entry, and automated total calculation.',
    category: 'Desktop Software',
    status: 'Built', // TODO: Confirm final status
    featured: true,
    year: '', // TODO: Add verified build year/date
    problem:
      'Manual billing calculations for customers and line-item products are repetitive and prone to arithmetic mistakes.',
    solution:
      'A desktop billing utility built in Python with Tkinter that organizes customer and product entry into one interface with automated total calculation.',
    techStack: ['Python', 'Tkinter'],
    features: [
      'Customer information entry',
      'Product line-item entry',
      'Automated bill total calculation',
      'Lightweight Python Tkinter desktop UI',
    ],
    screenshots: [], // TODO: Add verified screenshot paths in /images/projects/rigkit/
    architectureSteps: [
      'Tkinter Desktop Form (Customer & Product Fields)',
      'Line-Item State Collection',
      'Automated Total Calculation Logic',
      'Displayed Billing Summary',
    ],
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add release/download URL if applicable
  },
  {
    slug: 'ai-scholarship-assistant',
    title: 'AI Scholarship Assistant',
    tagline:
      'AI assistant prototype designed to help users explore and navigate government scholarship queries.',
    category: 'AI Prototype',
    status: 'Prototype',
    featured: true,
    year: '', // TODO: Add verified build year/date
    problem:
      'Government scholarship guidelines and eligibility details can be difficult for students to parse quickly.', // TODO: Expand with specific scope & verified observations
    solution:
      'An AI assistant prototype focused on answering and guiding government scholarship queries in a more approachable format.', // TODO: Add specific AI stack, prompt/workflow details, and verified metrics
    techStack: ['AI / Prompt Engineering'], // TODO: Confirm exact API, model, and frontend/backend stack
    features: [
      'Government scholarship query assistance (prototype)', // TODO: Add verified feature list
    ],
    screenshots: [], // TODO: Add verified screenshot paths in /images/projects/scholarship-ai/
    architectureSteps: [
      'User Scholarship Query',
      'AI Assistant / Prompt Layer',
      'Guided Scholarship Response',
    ], // TODO: Confirm exact system pipeline
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add verified live demo URL
  },
  {
    slug: 'dynamic-train-eta-prediction',
    title: 'Dynamic Train ETA Prediction System',
    tagline:
      'Prototype for dynamic expected time of arrival forecasting for coaching trains.',
    category: 'AI & Forecasting',
    status: 'Prototype',
    featured: true,
    year: '', // TODO: Add verified build year/date
    problem:
      'Static rail timetables do not reflect evolving delays affecting coaching train arrival times.', // TODO: Add verified problem details and target routes/scope
    solution:
      'A prototype exploring dynamic expected time of arrival (ETA) forecasting for coaching trains.', // TODO: Add verified model details, data inputs, and evaluation metrics
    techStack: ['Python'], // TODO: Confirm exact forecasting/ML libraries and stack
    features: [
      'Dynamic expected time of arrival (ETA) forecasting prototype for coaching trains', // TODO: Add verified features
    ],
    screenshots: [], // TODO: Add verified screenshot paths in /images/projects/train-eta/
    architectureSteps: [
      'Coaching Train Schedule & Status Inputs',
      'ETA Forecasting Module (Prototype)',
      'Updated Arrival Time Output',
    ], // TODO: Confirm model architecture & verified data sources
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add verified demo URL
  },

  // --- Additional Projects (hidden behind "All / More" filter by default) ---
  {
    slug: 'akilan-notes',
    title: 'AKILAN NOTES',
    tagline:
      'Web note-taking application integrating Google Gemini API for handwriting OCR and markup.',
    category: 'Full-Stack & AI',
    status: 'Prototype', // TODO: Confirm final status
    featured: false,
    year: '', // TODO: Add verified build year/date
    problem:
      'Handwritten notes are difficult to search, edit, and organize alongside digital study material.',
    solution:
      'A web note-taking app leveraging the Google Gemini API for handwriting OCR and structured markup.',
    techStack: ['Google Gemini API', 'JavaScript', 'HTML', 'CSS'], // TODO: Confirm full stack
    features: [
      'Web-based note taking',
      'Handwriting OCR via Google Gemini API',
      'Markup support',
    ],
    screenshots: [], // TODO: Add verified screenshots
    architectureSteps: [
      'Handwritten Image / Note Input',
      'Google Gemini API OCR Processing',
      'Structured Markup & Editable Note View',
    ],
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add verified live deployment URL
  },
  {
    slug: 'trustmart-ai',
    title: 'TRUSTMART-AI',
    tagline:
      'Authenticity verification platform combining 3D model, certificate, QR, and IMEI checks.',
    category: 'AI Prototype',
    status: 'Prototype', // TODO: Confirm final status
    featured: false,
    year: '', // TODO: Add verified build year/date
    problem:
      'Verifying product authenticity often requires checking multiple separate identifiers and visual references.',
    solution:
      'An authenticity verification platform concept uniting 3D model inspection with certificate, QR, and IMEI verification checks.',
    techStack: ['AI / Prompt Engineering', 'Web Technologies'], // TODO: Confirm exact stack
    features: [
      '3D model check',
      'Certificate check',
      'QR verification',
      'IMEI check',
    ],
    screenshots: [], // TODO: Add verified screenshots
    architectureSteps: [
      'Product Identifier / Media Input (3D, Certificate, QR, IMEI)',
      'Multi-Check Verification Layer',
      'Authenticity Check Result',
    ],
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add verified live deployment URL
  },
  {
    slug: 'ninaivumap',
    title: 'NinaivuMap',
    tagline:
      'Location-based hazard and historical memory web map.',
    category: 'Web Application',
    status: 'Prototype', // TODO: Confirm final status
    featured: false,
    year: '', // TODO: Add verified build year/date
    problem:
      'Local hazard context and historical place memory are rarely visible together on a single interactive map.',
    solution:
      'A web map designed to present location-based hazard information alongside historical memory.',
    techStack: ['JavaScript', 'HTML', 'CSS'], // TODO: Confirm mapping library & backend stack
    features: [
      'Location-based hazard mapping',
      'Historical memory entries on the web map',
    ],
    screenshots: [], // TODO: Add verified screenshots
    architectureSteps: [
      'Location Selection / Map View',
      'Hazard & Historical Memory Layers',
      'Interactive Contextual Display',
    ],
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add verified live deployment URL
  },
  {
    slug: 'ip-sakti',
    title: 'IP-SAKTI',
    tagline:
      'AI legal document assistant prototype.',
    category: 'AI Prototype',
    status: 'Prototype',
    featured: false,
    year: '', // TODO: Add verified build year/date
    problem:
      'Legal documents are dense and time-consuming to review without structured assistance.', // TODO: Confirm exact scope
    solution:
      'An AI legal document assistant prototype.', // TODO: Add verified details, stack, and metrics
    techStack: ['AI / Prompt Engineering'], // TODO: Confirm exact stack
    features: [
      'AI legal document assistance (prototype)', // TODO: Add verified features
    ],
    screenshots: [], // TODO: Add verified screenshots
    architectureSteps: [
      'Legal Document Input',
      'AI Document Assistant Layer',
      'Structured Summary / Assistance Output',
    ],
    repoUrl: '', // TODO: Add verified GitHub repository URL
    liveUrl: '', // TODO: Add verified live deployment URL
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
export const additionalProjects = projects.filter((project) => !project.featured)

export const projectCategories = [
  'All',
  ...Array.from(new Set(projects.map((project) => project.category))),
]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null
}
