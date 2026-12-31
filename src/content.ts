export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  /** Multi-paragraph story rendered inside the Behind the Build window */
  overview: string[];
  /** Status tags displayed at the top of the project card & story header */
  statusTags?: string[];
  tags: string[];
  imageAlt: string;
  /** Path/URL to project screenshot */
  imageSrc?: string;
  imageFit?: 'contain' | 'cover';
  /** Screen backdrop color matched to screenshot edges so letterboxed frames blend seamlessly */
  screenBg?: string;
  githubUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PORTFOLIO_CONTENT = {
  meta: {
    siteTitle: 'Shivaraj — AI & Software Portfolio',
    loadingText: 'Wandering into the meadow...',
  },
  home: {
    name: 'Aspiring Backend & AI Engineer',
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
        githubUrl: 'https://github.com/Shivraj-G/Quest-Board',
      },
      {
        id: 'kaizen-ai',
        title: 'Kaizen — AI Agent',
        subtitle: 'A lightweight AI agent built for local Small Language Models (SLMs).',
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
        githubUrl: 'https://github.com/Shivraj-G/Kaizen---AI-Agent',
      },
      {
        id: 'cold-case',
        title: 'Cold Case',
        subtitle: 'A detective game featuring AI-powered suspects and real-time interrogations.',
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
        githubUrl: 'https://github.com/Shivraj-G/Cold-Case',
      },
    ] as ProjectItem[],
    openSourceTitle: 'Open Source contributions',
    openSourceSubtitle: 'Community PRs & repositories',
    openSourceGithubUrl: 'https://github.com/Shivraj-G',
  },
  skills: {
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
  },
};
