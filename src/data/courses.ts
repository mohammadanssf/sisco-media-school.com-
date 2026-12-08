export type CourseCategory = 'all' | 'design' | 'media' | 'ai';

export interface CourseItem {
  id: string;
  title: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  format: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  tools: string[];
  outcome: string;
  capstone: string;
  modules: {
    title: string;
    details: string;
  }[];
  careerRoles: string[];
}

export const COURSES: CourseItem[] = [
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    category: 'design',
    categoryLabel: 'Visual Identity',
    duration: '16 Weeks',
    format: 'Studio & Print Lab',
    image: '/src/assets/images/course_graphic_design_1796723304995.jpg',
    imageAlt: 'Graphic designer desk with typography grids, colour swatches, and drawing tablet',
    shortDescription:
      'Master brand identity systems, editorial typography, packaging, and visual storytelling from concept sketches to print-ready production.',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign', 'Brand Systems'],
    outcome: 'Graduate with 4 complete brand identity books and print packaging case studies.',
    capstone: 'Full rebrand and multi-format visual guideline package for a regional Kerala lifestyle brand.',
    modules: [
      {
        title: '01. Typography, Grids & Visual Hierarchy',
        details: 'Type pairing, modular editorial grids, balance, and multi-column publication layouts.',
      },
      {
        title: '02. Logo Construction & Brand Identity',
        details: 'Concept ideation, vector geometry, colour systems, and comprehensive brand manuals.',
      },
      {
        title: '03. Packaging, Print & Pre-Press Production',
        details: 'Dielines, CMYK separations, paper stocks, and press-ready artwork preparation.',
      },
      {
        title: '04. Campaign Art Direction & Portfolio',
        details: 'Social visual campaigns, mockup staging, and agency-ready portfolio curation.',
      },
    ],
    careerRoles: ['Brand Identity Designer', 'Visual Designer', 'Packaging Specialist', 'Art Director'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'media',
    categoryLabel: 'Performance & Growth',
    duration: '14 Weeks',
    format: 'Live Campaign Lab',
    image: '/src/assets/images/course_digital_marketing_1796723305018.jpg',
    imageAlt: 'Digital marketing strategist analysing campaign performance graphs and brand moodboards',
    shortDescription:
      'Plan, launch, and optimize measurable acquisition campaigns across search, social media, content funnels, and conversion analytics.',
    tools: ['Google Ads', 'Meta Business Suite', 'GA4 Analytics', 'Technical SEO'],
    outcome: 'Manage live test budgets, audit real business websites, and build full-funnel growth reports.',
    capstone: 'End-to-end 90-day acquisition plan and live ad campaign audit for an active D2C business.',
    modules: [
      {
        title: '01. Search Engine Optimization & Content Strategy',
        details: 'Keyword architecture, technical site audits, local Kerala SEO, and editorial funnels.',
      },
      {
        title: '02. Paid Search & Social Performance Ads',
        details: 'Google Search, Meta creative testing, audience segmentation, and ROAS optimization.',
      },
      {
        title: '03. Analytics, Tagging & Conversion Tracking',
        details: 'GA4 event attribution, Tag Manager setup, funnel drop-off diagnostics, and dashboards.',
      },
      {
        title: '04. Email Automation & Client Pitching',
        details: 'Retention workflows, copywriting frameworks, and reporting decks for agency clients.',
      },
    ],
    careerRoles: ['Performance Marketer', 'SEO Strategist', 'Growth Marketing Specialist', 'Media Buyer'],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    category: 'media',
    categoryLabel: 'Post-Production',
    duration: '16 Weeks',
    format: 'Cinema Edit Suite',
    image: '/src/assets/images/course_video_editing_1796723305908.jpg',
    imageAlt: 'Professional video editor working at a colour grading console and timeline monitor',
    shortDescription:
      'Shape compelling stories through rhythmic narrative cutting, cinema colour grading, sound design, and motion graphics for commercial media.',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Audition'],
    outcome: 'Deliver narrative short-form reels, commercial spots, and colour-graded documentary edits.',
    capstone: 'Multi-camera commercial edit with custom colour grade, sound mix, and motion title package.',
    modules: [
      {
        title: '01. Narrative Pacing & Multi-Cam Editing',
        details: 'Story structure, J/L cuts, proxy workflows, and documentary/commercial assembly.',
      },
      {
        title: '02. Colour Correction & DaVinci Grading',
        details: 'Scopes, log-to-Rec.709 pipelines, skin-tone isolation, and cinematic look development.',
      },
      {
        title: '03. Motion Graphics & Kinetic Title Design',
        details: 'Keyframe curves, lower thirds, compositing, and brand-matched visual transitions.',
      },
      {
        title: '04. Sound Mixing & Multi-Platform Delivery',
        details: 'Dialogue cleanup, foley layering, loudness standards, and 4K/vertical mastering.',
      },
    ],
    careerRoles: ['Commercial Video Editor', 'Colourist', 'Motion Graphics Editor', 'Post-Production Lead'],
  },
  {
    id: 'ui-ux-designing',
    title: 'UI/UX Designing',
    category: 'design',
    categoryLabel: 'Product Design',
    duration: '18 Weeks',
    format: 'Product Design Studio',
    image: '/src/assets/images/course_uiux_design_1796723305955.jpg',
    imageAlt: 'UI/UX product designer workstation showing mobile app user flows and dotted sketchbook',
    shortDescription:
      'Design intuitive web and mobile products backed by user research, information architecture, accessible design systems, and clickable prototypes.',
    tools: ['Figma', 'Design Systems', 'Prototyping', 'User Research'],
    outcome: 'Publish 2 deep UX case studies with interactive prototypes and developer handoff specs.',
    capstone: 'Zero-to-one cross-platform product design tested with real users and documented in Figma.',
    modules: [
      {
        title: '01. UX Research & Problem Framing',
        details: 'User interviews, usability heuristics, persona synthesis, and journey mapping.',
      },
      {
        title: '02. Information Architecture & Wireframing',
        details: 'Task flows, edge-case states, responsive grid architecture, and low-fidelity validation.',
      },
      {
        title: '03. Interface Craft & Scalable Design Systems',
        details: 'Auto-layout components, design tokens, WCAG contrast compliance, and micro-interactions.',
      },
      {
        title: '04. Interactive Prototyping & Dev Handoff',
        details: 'High-fidelity Figma flows, usability testing sessions, and engineering spec documentation.',
      },
    ],
    careerRoles: ['Product Designer', 'UI/UX Designer', 'Interaction Designer', 'Design Systems Specialist'],
  },
  {
    id: 'ai-tools-development',
    title: 'AI Tools & Development',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    duration: '16 Weeks',
    format: 'Applied AI Lab',
    image: '/src/assets/images/course_ai_development_1796723306785.jpg',
    imageAlt: 'Developer workstation with dual monitors displaying code architecture and AI workflow diagrams',
    shortDescription:
      'Build practical AI-powered web applications, creative production pipelines, and automated business workflows using modern developer tools.',
    tools: ['React & TypeScript', 'LLM APIs', 'Prompt Systems', 'Workflow Automation'],
    outcome: 'Ship 3 deployed AI tools and automated creative-tech pipelines with live source code.',
    capstone: 'Custom full-stack AI web tool solving a real media, agency, or business workflow bottleneck.',
    modules: [
      {
        title: '01. Applied Prompt Architecture & AI Media Pipelines',
        details: 'Structured prompting, multimodal content workflows, and quality evaluation criteria.',
      },
      {
        title: '02. Modern Web Foundations (TypeScript & React)',
        details: 'Component architecture, API integration, state management, and responsive UI engineering.',
      },
      {
        title: '03. Building with LLM APIs & Structured Outputs',
        details: 'Function calling, JSON schema validation, RAG patterns, and safe server-side routing.',
      },
      {
        title: '04. Workflow Automation & Product Deployment',
        details: 'Connecting webhooks, automated reporting pipelines, testing, and cloud deployment.',
      },
    ],
    careerRoles: ['AI Product Builder', 'Creative Technologist', 'Automation Specialist', 'Frontend AI Developer'],
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  metric: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Expert Trainers',
    metric: 'Active Industry Mentors',
    description:
      'Learn directly from art directors, senior film editors, performance marketers, and AI builders who ship real commercial work every week.',
  },
  {
    number: '02',
    title: 'Practical Training',
    metric: '80% Studio Lab Hours',
    description:
      'Textbooks never replace studio mileage. Every module runs inside live briefs, real ad dashboards, graded footage, and code reviews.',
  },
  {
    number: '03',
    title: 'Industry-Relevant Skills',
    metric: 'Quarterly Syllabus Sync',
    description:
      'Course stacks evolve alongside agency and product studio standards—combining core craft fundamentals with modern AI workflows.',
  },
  {
    number: '04',
    title: 'Creative Learning Environment',
    metric: '15 Seats Max / Cohort',
    description:
      'Dedicated studio workstations, collaborative critique walls, and small cohorts in Kerala ensure every student receives direct feedback.',
  },
  {
    number: '05',
    title: 'Career Development',
    metric: '100% Portfolio Sign-Off',
    description:
      'Graduate with structured portfolio case studies, mock studio interviews, freelance pricing playbooks, and placement guidance.',
  },
];

export interface StudioStep {
  id: string;
  step: string;
  label: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const PRACTICAL_APPROACH_STEPS: StudioStep[] = [
  {
    id: 'brief',
    step: '01',
    label: 'Monday Brief',
    title: 'Real-World Client & Studio Briefs',
    summary:
      'Each week opens with an industry-style project brief complete with target audience constraints, brand guidelines, and production deadlines.',
    deliverable: 'Output: Problem breakdown & creative direction deck',
  },
  {
    id: 'build',
    step: '02',
    label: 'Studio Sprint',
    title: 'Guided Hands-On Lab Execution',
    summary:
      'Students build inside calibrated studio workstations while mentors troubleshoot typography, edit pacing, UX flows, or code architecture in real time.',
    deliverable: 'Output: Working drafts, prototypes, or campaign builds',
  },
  {
    id: 'critique',
    step: '03',
    label: 'Peer Critique',
    title: 'Structured Mentor & Cohort Reviews',
    summary:
      'Work goes up on the review wall. You learn how to defend design decisions, absorb constructive critique, and iterate with studio precision.',
    deliverable: 'Output: Versioned revisions meeting agency standards',
  },
  {
    id: 'portfolio',
    step: '04',
    label: 'Portfolio Ship',
    title: 'Case Study & Career Launch',
    summary:
      'Every finished assignment is documented as an outcome-driven portfolio piece ready for creative agencies, tech teams, and freelance clients.',
    deliverable: 'Output: Public portfolio & interview readiness',
  },
];
