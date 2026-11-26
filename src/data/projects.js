// Centralised Project Portfolio Configuration
// Controls visibility, deployment status, assessment modules, and future redesign comparison.

export const projectsData = [
  {
    id: 'psybridge',
    slug: 'psybridge',
    number: '01',
    title: 'PsyBridge',
    subtitle: 'Therapist-Focused Digital Mental Health Assessment Platform',
    category: 'Healthcare Technology | Web Development | UI/UX Design | Research',
    shortCategory: 'Healthcare Tech · UI/UX',
    status: 'Developed',
    isUpcoming: false,
    liveUrl: 'https://psybridge-mbti.vercel.app/',
    githubUrl: 'https://github.com/aayushiasole',
    coverStyle: 'psybridge',
    summary:
      'PsyBridge is a therapist-focused digital mental health assessment platform designed to support structured assessments, automated scoring, and downloadable reports across psychological and cognitive screening workflows.',
    technologies: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Chakra UI',
      'FastAPI',
      'Python',
      'jsPDF',
      'GitHub',
      'Vercel',
    ],
    // Toggle `showPublicDemo: true` when Digit Span frontend refinement is complete
    assessmentModules: [
      {
        id: 'mbti',
        code: 'MOD · 01',
        name: 'MBTI Personality Assessment',
        focus: 'Cognitive preference & personality profiling across four dichotomies.',
        url: 'https://psybridge-mbti.vercel.app/',
        showPublicDemo: true,
        statusLabel: 'Live Module',
      },
      {
        id: 'phq9',
        code: 'MOD · 02',
        name: 'PHQ-9 Depression Screening',
        focus: 'Structured 9-item depression severity screening with automated scoring.',
        url: 'https://phq9.vercel.app/',
        showPublicDemo: true,
        statusLabel: 'Live Module',
      },
      {
        id: 'gad7',
        code: 'MOD · 03',
        name: 'GAD-7 Anxiety Screening',
        focus: '7-item generalised anxiety assessment with instant score breakdown.',
        url: 'https://gad7.vercel.app/',
        showPublicDemo: true,
        statusLabel: 'Live Module',
      },
      {
        id: 'gmhat',
        code: 'MOD · 04',
        name: 'GMHAT Mental Health Assessment',
        focus: 'Multi-domain structured mental health screening workflow for clinicians.',
        url: 'https://gmhat.vercel.app/',
        showPublicDemo: true,
        statusLabel: 'Live Module',
      },
      {
        id: 'digit-span',
        code: 'MOD · 05',
        name: 'Digit Span Memory Test',
        focus: 'Working memory and short-term auditory/visual recall sequence assessment.',
        url: 'https://digit-span-memory-test.vercel.app/',
        showPublicDemo: false, // Temporarily hidden during frontend visual refinement
        statusLabel: 'Interface Refinement in Progress',
      },
    ],
    implementedFeatures: [
      'Structured assessment questionnaires',
      'Responsive interfaces across desktop and tablet screens',
      'Automated assessment scoring logic',
      'Interactive answer selection with clear state feedback',
      'Real-time progress indicators during sessions',
      'Automated PDF report generation via jsPDF',
      'Structured CSV data export for session documentation',
      'Clinician-controlled local report storage',
      'Independently deployed assessment modules for modular access',
    ],
    associatedResearchIds: ['pub-ijacect-2025', 'pub-arxiv-2026'],
    // Hidden Future Frontend Redesign Comparison Config
    // Set `enabled: true` once redesigned screenshots and assets are supplied
    futureRedesign: {
      enabled: false,
      originalScreenshots: [],
      redesignedScreenshots: [],
      updatedTypography: '',
      updatedColorPalette: [],
      reusableComponents: [],
      responsiveImprovements: [],
      accessibilityImprovements: [],
      navigationImprovements: [],
      designRationale: '',
    },
    caseStudy: {
      overview:
        'PsyBridge is a therapist-focused digital mental health assessment platform designed to support structured assessments, automated scoring, and downloadable reports. The platform brings five psychological and cognitive assessment modules—MBTI Personality Assessment, PHQ-9 Depression Screening, GAD-7 Anxiety Screening, GMHAT Mental Health Assessment, and the Digit Span Memory Test—into a technology-supported workflow intended for mental health professionals.',
      disclaimer:
        'PsyBridge is an implemented web application built to assist structured assessment administration and documentation. It is distinct from ongoing proposed research frameworks and is not presented as a clinically validated diagnostic product or a substitute for professional medical judgement.',
      problemStatement:
        'Administering multiple standardized questionnaires and cognitive tasks manually often fragments clinician workflows, introduces scoring friction, and requires repetitive transcription into session documentation.',
      intendedUsers:
        'Mental health professionals, therapists, counsellors, and clinical researchers seeking structured digital administration and clean local documentation of psychological and cognitive assessments.',
      objectives: [
        'Unify five distinct psychological and cognitive instruments into a cohesive, accessible digital workflow.',
        'Automate score computation and severity categorization to minimize manual calculation overhead.',
        'Enable instant, structured PDF and CSV report generation controlled directly by the clinician.',
        'Maintain modular, independently deployable web interfaces so individual assessments remain lightweight and fast.',
      ],
      userRequirements: [
        'Distraction-free, calm visual presentation suitable for sensitive mental health contexts.',
        'Clear step-by-step question progression with intuitive option selection.',
        'Immediate, transparent scoring summaries without requiring persistent central cloud accounts.',
        'Portable output formats (PDF and CSV) compatible with local clinical record-keeping.',
      ],
      visualDesignApproach:
        'Designed around calm, low-glare surfaces, clear typographic hierarchy, and restrained visual cues so respondents can focus comfortably on each question without visual fatigue or alarmist colours.',
      userExperience:
        'Each module guides users sequentially through validated item sets with progress indicators, clear response states, and immediate post-completion summary views tailored for practitioner review.',
      applicationArchitecture:
        'Architected as a modular suite of independently deployed React frontend applications paired with FastAPI/Python service endpoints and client-side PDF/CSV export utilities. Separating MBTI, PHQ-9, GAD-7, GMHAT, and Digit Span into dedicated modules ensures fault isolation, rapid load times, and focused maintenance.',
      assessmentWorkflows: [
        'Module Selection: Practitioner selects the required psychological screening or cognitive memory test.',
        'Guided Administration: Respondent completes structured prompts with real-time progress tracking.',
        'Automated Scoring: Responses are evaluated deterministically according to each instrument’s scoring rules.',
        'Report Generation & Export: Clinician reviews computed outcomes and exports formatted PDF reports or CSV records locally.',
      ],
      technicalImplementation:
        'Built using React.js, JavaScript (ES6+), Tailwind CSS, and Chakra UI for responsive component layouts, supported by Python and FastAPI for backend processing, and jsPDF for client-side document generation. Deployed continuously via GitHub and Vercel.',
      privacyConsiderations:
        'Designed with clinician-controlled local report storage rather than centralized public user accounts, minimizing unnecessary data exposure and keeping exported assessment records under practitioner control.',
      challengesAndLearnings:
        'Balancing clinical clarity across five structurally different instruments—from Likert-scale screenings (PHQ-9, GAD-7) to multi-dimensional profiling (MBTI) and working memory sequences (Digit Span)—highlighted the value of modular architecture and iterative interface refinement.',
    },
  },
  {
    id: 'wayfind-careers',
    slug: 'wayfind-careers',
    number: '02',
    title: 'Wayfind Careers',
    subtitle: 'Organised Recruitment & Career Opportunities Web Platform',
    category: 'Recruitment Technology | Business Website | Frontend Development',
    shortCategory: 'Recruitment Tech · Frontend',
    status: 'Developed — Deployment Pending',
    isUpcoming: false,
    // Set actual URL once deployed to automatically switch status badge to "View Live Website" button
    liveUrl: '',
    deploymentStatusLabel: 'Live Preview Coming Soon',
    githubUrl: '',
    coverStyle: 'wayfind',
    summary:
      'Wayfind Careers is a recruitment-focused website designed to present hiring opportunities and recruitment-related information through an organised, trustworthy digital interface.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Web Design',
      'UI/UX Architecture',
    ],
    implementedFeatures: [
      'Structured presentation of hiring opportunities and career pathways',
      'Clear, intuitive top-level navigation for candidates and employers',
      'Responsive desktop and mobile layout architecture',
      'Cohesive editorial typography and trustworthy corporate colour palette',
      'Organised recruitment information hierarchy for effortless scanning',
    ],
    caseStudy: {
      overview:
        'Wayfind Careers is an existing developed recruitment website created to present hiring opportunities and recruitment-related information through a clear, structured, and approachable digital interface.',
      businessObjectives: [
        'Establish a credible, professional digital presence for recruitment communications.',
        'Present career opportunities and organisational information in an easily navigable structure.',
        'Ensure consistent readability and usability across both desktop and mobile devices.',
      ],
      targetAudience:
        'Prospective candidates exploring career opportunities and organisations seeking clear recruitment information.',
      visualDesign:
        'Built around clean visual balance, disciplined spacing, and approachable corporate aesthetics that inspire trust and clarity without visual clutter.',
      designApproach:
        'Focused on clarity-first editorial hierarchy—ensuring role information, company context, and navigation pathways are immediately legible.',
      informationArchitecture:
        'Organised into logical, scannable content sections that guide visitors smoothly from overview messaging to specific opportunity details and contact pathways.',
      desktopLayouts:
        'Wide-format multi-column grids utilizing generous whitespace, aligned typographic anchors, and structured content cards for effortless desktop scanning.',
      mobileLayouts:
        'Fluid single-column stacking with touch-friendly navigation controls and preserved typographic contrast for mobile browsing.',
      technologiesUsed: [
        'Semantic HTML5',
        'Modern CSS3 (Grid & Flexbox)',
        'JavaScript (ES6+)',
        'Responsive Layout System',
      ],
      implementedFeatures: [
        'Structured recruitment opportunity listings and informational sections',
        'Responsive navigation and adaptive grid layouts',
        'Cohesive brand colour system and typographic hierarchy',
        'Accessible semantic markup and clean form/contact presentation',
      ],
      developmentApproach:
        'Developed with clean, maintainable frontend architecture prioritizing semantic structure, responsive breakpoints, and visual consistency across viewports.',
      designDecisions:
        'Prioritized calm, authoritative typography and uncluttered layouts over decorative distractions so visitors can evaluate opportunities efficiently.',
    },
  },
  {
    id: 'upcoming-website',
    slug: 'upcoming-website',
    number: '03',
    title: 'New Website Loading Soon',
    subtitle: 'A new digital experience is taking shape.',
    category: 'Upcoming Website | Creative Development',
    shortCategory: 'Creative Development',
    status: 'Currently in Development',
    isUpcoming: true,
    teaserHeadline: 'Something New Is Loading...',
    teaserSubheadline: 'A new digital experience is taking shape.',
    teaserDescription:
      "I'm currently working on another website, exploring new creative directions and frontend development possibilities. This project will be added to my portfolio once it is ready to share.",
    teaserStatusLabel: 'Currently in Development',
    teaserFooterText: 'New Website Loading Soon.',
    liveUrl: '',
    githubUrl: '',
    coverStyle: 'upcoming',
  },
];
