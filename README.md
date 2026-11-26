# Aayushi Asole — Personal Portfolio & Digital Journal

A Pinterest-inspired editorial personal portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **React Router DOM**, **Framer Motion**, and **Lucide React**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build (Vercel-Ready)

```bash
npm run build
```

## Project Structure

```text
├── public/
│   └── favicon.svg                 # Custom AA monogram favicon
├── src/
│   ├── components/
│   │   ├── DiscoverCard.jsx        # Pinterest-inspired masonry discovery card
│   │   ├── ExperienceCard.jsx      # Expandable timeline experience card
│   │   ├── Footer.jsx              # Editorial footer with AA monogram
│   │   ├── HeroComposition.jsx     # Photograph-free abstract geometric composition
│   │   ├── Monogram.jsx            # Custom AA monogram SVG component
│   │   ├── Navbar.jsx              # Sticky responsive navigation bar
│   │   ├── ProjectCard.jsx         # Project & upcoming teaser card
│   │   ├── PsyBridgeRedesignComparison.jsx # Hidden future comparison component
│   │   ├── PublicationCard.jsx     # Research paper card with citation copy
│   │   ├── SectionHeader.jsx       # Numbered editorial section header
│   │   └── SkillGroup.jsx          # Bento skill group card
│   ├── data/
│   │   ├── achievementsAndLeadership.js
│   │   ├── discover.js
│   │   ├── education.js
│   │   ├── experience.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── research.js
│   │   └── skills.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── ProjectCaseStudy.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── vercel.json
```
