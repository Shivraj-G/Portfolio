export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageAlt: string;
  /** Optional path/URL to a real screenshot; falls back to stylized preview if omitted */
  imageSrc?: string;
  accentGradient: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface OpenSourceItem {
  repo: string;
  description: string;
  url: string;
  status: 'Merged' | 'Active' | 'Maintainer';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LearningItem {
  topic: string;
  detail: string;
  status: 'Learning' | 'Building' | 'Exploring';
  progress: number;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const PORTFOLIO_CONTENT = {
  meta: {
    siteTitle: 'Shivaraj — AI & Software Portfolio',
    loadingText: 'Wandering into the meadow...',
  },
  home: {
    name: 'Shivaraj',
    tagline: 'Building thoughtful software & aspiring AI engineer.',
    scrollHint: 'Scroll to begin',
  },
  about: {
    eyebrow: 'About me',
    heading: 'Quiet curiosity, practical systems.',
    paragraphs: [
      'I enjoy building calm, reliable tools where clean engineering meets thoughtful design. Lately my focus is shifting deeper into applied AI—turning language models and retrieval pipelines into dependable everyday software.',
      'Away from the terminal, I like slow walks, fresh air, and sketches that turn into weekend prototypes.',
    ],
  },
  projects: {
    eyebrow: 'Selected Work',
    items: [
      {
        id: 'quest-board',
        title: 'Quest Board',
        description:
          'A full-stack gamified quest and bounty platform where teams post tasks as quests, claim bounties, track XP, and ship work together.',
        tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
        imageAlt: 'Quest Board project preview showing quest cards and bounty tracking',
        accentGradient: 'linear-gradient(135deg, #f6d5df 0%, #e4efe3 100%)',
        liveUrl: 'https://example.com/quest-board',
        githubUrl: 'https://github.com/example/quest-board',
      },
      {
        id: 'kaizen-ai',
        title: 'Kaizen AI Agent',
        description:
          'A local-first terminal AI agent harness powered by Ollama and DuckDuckGo search, designed for iterative tool use and fast private workflows.',
        tags: ['Python', 'Ollama', 'DuckDuckGo', 'CLI'],
        imageAlt: 'Kaizen AI Agent terminal workflow preview',
        accentGradient: 'linear-gradient(135deg, #e4efe3 0%, #dce9f5 100%)',
        githubUrl: 'https://github.com/example/kaizen-ai-agent',
      },
    ] as ProjectItem[],
    openSourceTitle: 'Open Source Contributions',
    openSourceItems: [
      {
        repo: 'ollama/ollama-python',
        description: 'Improved streaming tool-call edge cases and added typed examples.',
        url: 'https://github.com/example/ollama-python',
        status: 'Merged',
      },
      {
        repo: 'fastapi/fastapi-rag-starter',
        description: 'Added hybrid BM25 + dense vector retrieval middleware.',
        url: 'https://github.com/example/fastapi-rag-starter',
        status: 'Active',
      },
      {
        repo: 'local-agents/eval-harness',
        description: 'Lightweight benchmark suite for local tool-calling models.',
        url: 'https://github.com/example/eval-harness',
        status: 'Maintainer',
      },
    ] as OpenSourceItem[],
  },
  skills: {
    techStackTitle: 'Tech Stack',
    techGroups: [
      {
        category: 'Languages',
        items: ['Python', 'TypeScript', 'SQL', 'Bash'],
      },
      {
        category: 'Frameworks',
        items: ['FastAPI', 'React', 'Node.js', 'Vite'],
      },
      {
        category: 'AI / ML',
        items: ['LLMs', 'RAG Pipelines', 'Tool-Use Agents', 'Embeddings', 'Ollama'],
      },
      {
        category: 'Tools',
        items: ['Git', 'Docker', 'PostgreSQL', 'Linux'],
      },
    ] as SkillGroup[],
    learningTitle: 'Currently Learning & In Progress',
    learningSubtitle: 'Road to becoming an AI Engineer',
    learningItems: [
      {
        topic: 'LLM Agents & Tool Orchestration',
        detail: 'Structured outputs, memory loops, and deterministic evals',
        status: 'Building',
        progress: 78,
      },
      {
        topic: 'Retrieval-Augmented Generation (RAG)',
        detail: 'Chunking strategies, hybrid search, and reranking',
        status: 'Learning',
        progress: 70,
      },
      {
        topic: 'Fine-Tuning & LoRA Adapters',
        detail: 'Dataset curation and domain adaptation on open-weight models',
        status: 'Exploring',
        progress: 45,
      },
      {
        topic: 'Production Inference with FastAPI',
        detail: 'Streaming SSE, latency profiling, and async worker queues',
        status: 'Building',
        progress: 65,
      },
    ] as LearningItem[],
  },
  contact: {
    heading: 'Thanks for scrolling. See you around.',
    subheading: 'Always open to conversations on AI engineering, open source, and thoughtful builds.',
    backToTopLabel: 'Back to top',
    socials: [
      { label: 'GitHub', href: 'https://github.com', handle: '@shivaraj' },
      { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'in/shivaraj' },
      { label: 'X', href: 'https://x.com', handle: '@shivaraj' },
      { label: 'Email', href: 'mailto:hello@example.com', handle: 'hello@example.com' },
    ] as SocialLink[],
    footerNote: 'Crafted softly with React, GSAP & Lenis.',
  },
};
