export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  /** Bold lead line rendered at the start of the middle text block */
  lead?: string;
  /** Placeholder multi-paragraph info displayed in the middle text block */
  overview: string[];
  /** Status tags displayed at the top of the project details card */
  statusTags?: string[];
  tags: string[];
  imageAlt: string;
  /** Path/URL to project screenshot */
  imageSrc?: string;
  imageFit?: 'contain' | 'cover';
  /** Screen backdrop color matched to screenshot edges so letterboxed frames blend seamlessly */
  screenBg?: string;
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
    name: 'Aspiring AI engineer',
    tagline:
      'Building backend systems, AI agents, and exploring the strange, useful world of LLMs.',
    scrollHint: 'Scroll to begin',
  },
  projects: {
    eyebrow: 'Selected Work',
    items: [
      {
        id: 'quest-board',
        title: 'Quest Board',
        subtitle: 'A gamified freelancing marketplace inspired by classic fantasy RPGs',
        description:
          'A full-stack gamified quest and bounty platform where teams post tasks as quests, claim bounties, track XP, and ship work together.',
        overview: [
          "You know RPGs or Animes with an Adventurer's Guild, where quests are posted, adventurers accept bounties, complete their missions, and earn rewards. Build their reputation, complete quests, and climb the ranks.",
          'Quest Board started as an experimental project while I was learning backend development. The idea was simple: what if boring freelancing platforms felt more like a classic fantasy RPG?',
          "Instead of browsing gigs, you're hunting bounties. Instead of clients, you've got quest givers. And instead of just completing tasks, you're building your reputation as an adventurer.",
          'Pretty cool, right? hehe...',
        ],
        tags: [
          'Python',
          'FastAPI',
          'SQLAlchemy',
          'PostgreSQL',
          'JWT (python-jose)',
          'bcrypt via passlib',
          'slowapi (rate limiting)',
        ],
        statusTags: ['Archived'],
        imageAlt: 'Quest Board web app preview showing dark gold guild interface and quest card',
        imageFit: 'contain',
        screenBg: '#0e0c08',
        accentGradient: 'linear-gradient(135deg, #f6d5df 0%, #e4efe3 100%)',
        githubUrl: 'https://github.com/Shivraj-G/Quest-Board',
      },
      {
        id: 'kaizen-ai',
        title: 'Kaizen — AI Agent',
        subtitle: 'A lightweight AI agent built for local Small Language Models (SLMs).',
        description:
          'A local-first terminal AI agent harness powered by Ollama and DuckDuckGo search, designed for iterative tool use and fast private workflows.',
        overview: [
          'I built this guy because I wanted an AI agent that could run entirely on my laptop, without relying on expensive cloud APIs or massive language models.',
          'It started when I experimented with Ollama and Hermes. The problem? Hermes required a model with a 32K+ context window, which my laptop simply couldn\'t handle. And paying for cloud models wasn\'t exactly an option either.',
          'So, did I give up on it?',
          '**Aw hell nah.**',
          'I just built Kaizen from scratch using raw Python — no LangChain, no LangGraph, no agent frameworks. Just Python, a local model, and a whole lot of experimentation.',
          'The result? My own lightweight AI agent that can use tools, interact with files, browse the web, and work with local documents through RAG.',
          "hehe..I'm Goated Fr!",
        ],
        tags: [
          'Python',
          'Ollama',
          'Qwen 3B',
          'nomic-embed',
          'numpy',
          'DDGs',
          'rich',
          'python-docx',
          'pdfminer.six',
        ],
        statusTags: ['Completed', 'Stable'],
        imageAlt: 'Kaizen AI Agent terminal screenshot listing local tools and RAG pipeline',
        imageFit: 'contain',
        screenBg: '#191a1b',
        accentGradient: 'linear-gradient(135deg, #e4efe3 0%, #dce9f5 100%)',
        githubUrl: 'https://github.com/Shivraj-G/Kaizen---AI-Agent',
      },
      {
        id: 'cold-case',
        title: 'Cold Case',
        subtitle: 'A detective game featuring AI-powered suspects and real-time interrogations.',
        description:
          'An interactive murder-mystery interrogation game where AI-driven suspects hold secrets, alibis, and shifting reactions under questioning.',
        overview: [
          "Aren't detective games getting a little boring? You walk into an interrogation room, pick a question from a predefined menu, and get a scripted response. Rinse and repeat. Fuhhh...!",
          'But what if you could ask *anything*?',
          'No predefined dialogues. No rigid interrogation scripts. Just you, the suspects, and a conversation happening in real time.',
          'Now, you might say, *"Can\'t I just ask ChatGPT to act as a suspect?"*',
          'Aw Come on, burhh!',
          "Here, you're not simply chatting with an AI. You're investigating an actual crime. Inspect crime scenes and gathered evidence, connect clues, and interrogate multiple suspects. Each suspect has their own personality, knowledge, secrets, and version of events. They only know their part of the story, and they're certainly not going to tell you everything. Some will lie, some will mislead you, and others will try their best to defend themselves.",
          "It's up to you to question their stories, catch inconsistencies, connect the evidence, and use your brains to uncover the truth.",
          'Now that\'s the real "Detactive" feeling. Isnt it?',
        ],
        tags: ['Python', 'Pydantic', 'Ollama', 'LLMs', 'Pytest'],
        statusTags: ['Prototype'],
        imageAlt: 'Cold Case pixel-art detective office key art with suspect board and case files',
        imageFit: 'contain',
        screenBg: '#0a080a',
        accentGradient: 'linear-gradient(135deg, #e6dfd5 0%, #d3c7b8 100%)',
        githubUrl: 'https://github.com/Shivraj-G/Cold-Case',
      },
    ] as ProjectItem[],
    openSourceTitle: 'Open Source contributions',
    openSourceSubtitle: 'Community PRs & repositories',
    openSourceGithubUrl: 'https://github.com/Shivraj-G',
    openSourceOverview: [
      'Placeholder overview for Open Source contributions: bug fixes, retrieval middleware, and lightweight evaluation helpers shared back with local-LLM and Python developer tooling ecosystems.',
      'Replace this note anytime with specific pull requests, maintainer highlights, or links to public work.',
    ],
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
        items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
      },
      {
        category: 'Backend & APIs',
        items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'Alembic', 'JWT auth', 'REST APIs'],
      },
      {
        category: 'Databases',
        items: ['PostgreSQL', 'MySQL'],
      },
      {
        category: 'DevOps & CI/CD',
        items: ['Git', 'GitHub Actions', 'Docker', 'Docker Compose'],
      },
      {
        category: 'AI / ML',
        items: ['Ollama', 'RAG', 'LLM Agents', 'Embeddings', 'Hugging Face', 'LangGraph'],
      },
      {
        category: 'Tools',
        items: ['GitHub', 'VS Code', 'Postman', 'Swagger', 'Linux', 'WSL2'],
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
