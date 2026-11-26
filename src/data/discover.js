import { projectsData } from './projects';
import { publicationsData } from './research';
import { achievementsData, leadershipData, beyondWorkData } from './achievementsAndLeadership';
import { experienceData } from './experience';
import { educationData } from './education';

export const discoverCategories = [
  'All',
  'Websites',
  'Research',
  'Creativity',
  'Achievements',
  'Leadership',
  'Learning',
];

const psybridge = projectsData.find((p) => p.id === 'psybridge');
const wayfind = projectsData.find((p) => p.id === 'wayfind-careers');
const upcoming = projectsData.find((p) => p.id === 'upcoming-website');

const pubJournal = publicationsData.find((p) => p.id === 'pub-ijacect-2025');
const pubArxiv = publicationsData.find((p) => p.id === 'pub-arxiv-2026');

const expo2025 = achievementsData.find((a) => a.id === 'expo-2025');
const academicAward = achievementsData.find((a) => a.id === 'academic-excellence');

const convosphere = leadershipData.find((l) => l.id === 'convosphere-2025');
const acmChapter = leadershipData.find((l) => l.id === 'acm-student-chapter');

const editCo = beyondWorkData.pillars.find((b) => b.id === 'that-girl-edit-co');
const artworkPillar = beyondWorkData.pillars.find((b) => b.id === 'artwork-illustration');

const infosys = experienceData.find((e) => e.id === 'infosys-springboard');
const btech = educationData.find((e) => e.id === 'btech');

export const discoverItems = [
  {
    id: 'disc-psybridge',
    category: 'Websites',
    tag: 'Project 01 · Healthcare Tech',
    title: psybridge.title,
    description: psybridge.summary,
    date: 'Developed',
    heightClass: 'tall',
    visualVariant: 'psybridge',
    destinationType: 'route',
    destination: `/work/${psybridge.slug}`,
    meta: 'React · FastAPI · 5 Modules',
  },
  {
    id: 'disc-pub-journal',
    category: 'Research',
    tag: 'Published Journal Article',
    title: pubJournal.title,
    description:
      'First-author paper in IJACECT Special Issue AIDCON-2025 exploring AI-augmented psychological screening and therapist-focused workflows.',
    date: pubJournal.date,
    heightClass: 'medium',
    visualVariant: 'journal',
    destinationType: 'section',
    destination: '#research',
    meta: 'First Author · DOI Verified',
  },
  {
    id: 'disc-edit-co',
    category: 'Creativity',
    tag: 'Creative Brand',
    title: editCo.title,
    description: editCo.description,
    date: 'Ongoing Curation',
    heightClass: 'tall',
    visualVariant: 'editorial-rose',
    destinationType: 'external',
    destination: editCo.linkUrl,
    meta: 'Pinterest · Visual Direction',
  },
  {
    id: 'disc-expo-2025',
    category: 'Achievements',
    tag: 'First Place · Startup Pitch',
    title: expo2025.title,
    description: expo2025.description,
    date: expo2025.year,
    heightClass: 'short',
    visualVariant: 'champagne-crest',
    destinationType: 'section',
    destination: '#achievements',
    meta: 'Entrepreneurship · Product Pitch',
  },
  {
    id: 'disc-wayfind',
    category: 'Websites',
    tag: 'Project 02 · Recruitment Tech',
    title: wayfind.title,
    description: wayfind.summary,
    date: wayfind.deploymentStatusLabel,
    heightClass: 'medium',
    visualVariant: 'wayfind',
    destinationType: 'route',
    destination: `/work/${wayfind.slug}`,
    meta: 'Frontend · Responsive UI',
  },
  {
    id: 'disc-convosphere',
    category: 'Leadership',
    tag: 'Student Coordinator',
    title: convosphere.title,
    description: convosphere.summary,
    date: convosphere.period,
    heightClass: 'medium',
    visualVariant: 'monogram-grid',
    destinationType: 'section',
    destination: '#leadership',
    meta: 'Dept. of CE & ACM Chapter',
  },
  {
    id: 'disc-pub-arxiv',
    category: 'Research',
    tag: 'arXiv Preprint',
    title: pubArxiv.title,
    description:
      'Interpretable multi-dimensional mental health assessment and decision-support framework evaluated on semi-synthetic profiles.',
    date: pubArxiv.date,
    heightClass: 'tall',
    visualVariant: 'arxiv-card',
    destinationType: 'section',
    destination: '#research',
    meta: 'Third Author · arXiv:2606.23673',
  },
  {
    id: 'disc-artwork',
    category: 'Creativity',
    tag: 'Personal Artwork & Design',
    title: artworkPillar.title,
    description: artworkPillar.description,
    date: 'Creative Journal',
    heightClass: 'short',
    visualVariant: 'line-art',
    destinationType: 'section',
    destination: '#beyond-work',
    meta: 'Typography · Line Studies',
  },
  {
    id: 'disc-upcoming',
    category: 'Websites',
    tag: 'Project 03 · In Development',
    title: upcoming.title,
    description: upcoming.teaserDescription,
    date: upcoming.teaserStatusLabel,
    heightClass: 'medium',
    visualVariant: 'loading-teaser',
    destinationType: 'section',
    destination: '#work',
    meta: 'Creative Frontend Exploration',
  },
  {
    id: 'disc-academic',
    category: 'Achievements',
    tag: '9.29 / 10 CGPA',
    title: `${academicAward.title} & B.Tech Honours`,
    description: `${academicAward.description} Graduating in Computer Engineering from ${btech.institution}.`,
    date: btech.period,
    heightClass: 'short',
    visualVariant: 'ivory-editorial',
    destinationType: 'section',
    destination: '#education',
    meta: 'Academic Merit',
  },
  {
    id: 'disc-acm',
    category: 'Leadership',
    tag: 'Core Organising Team',
    title: acmChapter.title,
    description: acmChapter.summary,
    date: acmChapter.period,
    heightClass: 'short',
    visualVariant: 'burgundy-minimal',
    destinationType: 'section',
    destination: '#leadership',
    meta: '2024–2025 Core Team',
  },
  {
    id: 'disc-infosys',
    category: 'Learning',
    tag: 'Apprenticeship & Emerging Tech',
    title: `${infosys.organization} — ${infosys.role}`,
    description: infosys.summary,
    date: infosys.period,
    heightClass: 'medium',
    visualVariant: 'learning-card',
    destinationType: 'section',
    destination: '#experience',
    meta: 'AI · NLP · Computer Vision · RPA',
  },
];
