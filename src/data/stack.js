export const stack = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'C#'],
  frontend: ['React', 'Next.js', 'React Native', 'Vue.js', 'HTML', 'CSS', 'Tailwind CSS'],
  backend: ['Django', 'FastAPI', 'Node.js', 'ASP.NET', 'Laravel', 'REST APIs', 'Prisma'],
  ai: [
    'LLMs',
    'RAG',
    'AI Agents',
    'Machine Learning',
    'Deep Learning'
  ],
  databases: ['PostgreSQL', 'MySQL', 'SQL Server'],
  tools: ['Git', 'GitHub', 'Docker', 'Jupyter Notebook'],
}

// Pink stripe (behind) and lime stripe (in front)
export const stripBack = [...stack.languages, ...stack.frontend, ...stack.backend]
export const stripFront = [...stack.ai, ...stack.databases, ...stack.tools]

// The three cards "Three layers, one developer"
export const pillars = [
  {
    id: 'frontend',
    number: '01',
    title: { en: 'Frontend', es: 'Frontend' },
    description: {
      en: 'Responsive, animated interfaces for web and mobile.',
      es: 'Interfaces responsivas y animadas para web y móvil.',
    },
    items: ['React', 'Next.js', 'Vue.js', 'React Native', 'Tailwind'],
  },
  {
    id: 'backend',
    number: '02',
    title: { en: 'Backend', es: 'Backend' },
    description: {
      en: 'REST APIs and data models that stay fast and clean.',
      es: 'APIs REST y modelos de datos rápidos y ordenados.',
    },
    items: ['Django', 'FastAPI', 'Node.js', 'ASP.NET', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'ai',
    number: '03',
    title: { en: 'AI', es: 'IA' },
    description: {
      en: 'Agents, RAG and ML that turn data into decisions.',
      es: 'Agentes, RAG y ML que convierten datos en decisiones.',
    },
    items: ['LangChain', 'RAG', 'LLMs', 'ElasticSearch', 'ML'],
    accent: true, // Pink Accent
  },
]