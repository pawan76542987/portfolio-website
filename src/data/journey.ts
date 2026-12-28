import { ExperienceItem } from '@/types';

export const journeyData: ExperienceItem[] = [
  {
    id: 'undergrad-education',
    period: '2025 — Present (2nd Year)',
    role: 'B.Tech in Computer Science & Engineering (AI & ML)',
    organization: 'Mirai School of Technology',
    type: 'education',
    location: 'Ghaziabad, India',
    description:
      'Pursuing foundational and advanced undergraduate coursework in Computer Science with a specialization in Artificial Intelligence and Machine Learning. Actively engaged in algorithmic problem solving, software engineering principles, and systems programming.',
    highlights: [
      'Core focus on Data Structures & Algorithms (C++)',
      'Object-Oriented Programming and Software Engineering fundamentals',
      'Exploration of Machine Learning concepts, linear algebra, and data science tooling',
      'Hands-on laboratory coursework and practical application development',
    ],
    skillsUsed: ['C++', 'Python', 'DSA', 'OOP', 'Mathematics', 'Computer Science Fundamentals'],
  },
  {
    id: 'freelance-web-dev',
    period: 'Ongoing Projects',
    role: 'Independent Web Projects & Frontend Development',
    organization: 'Personal Projects & Coursework',
    type: 'building',
    location: 'Remote / Delhi NCR',
    description:
      'Building responsive web interfaces and practicing frontend development through personal projects and coursework. Available for small, clearly scoped web assignments.',
    highlights: [
      'Built responsive web interfaces in personal projects and coursework',
      'Built sample pricing sections, interactive catalogs and contact layouts',
      'Practiced responsive layouts and mobile viewport testing',
      'Deployed personal web projects on Vercel',
    ],
    skillsUsed: ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Vercel'],
  },
  {
    id: 'creative-engineering-lab',
    period: 'Continuous Exploration',
    role: 'Digital Engineering Lab & Open Source',
    organization: 'Self-Directed Exploration',
    type: 'building',
    location: 'Open Source / GitHub',
    description:
      'Building experimental interactive projects, testing modern web standards, exploring WebGL/3D graphics with Three.js, and continuously refining algorithmic problem solving.',
    highlights: [
      'Implemented real-time 3D scenes and particle shaders on the web',
      'Explored modern frontend design patterns and micro-interaction architectures',
      'Consistent practice on core algorithmic data structures and competitive programming patterns',
    ],
    skillsUsed: ['Three.js', 'WebGL', 'Modern CSS', 'TypeScript', 'Git'],
  },
];
