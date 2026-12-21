export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Research" | "Engineering" | "Product";
  date: string;
  readTime: string;
  author: string;
  sampleNote?: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-ai-security-needs-evidence-not-assumptions",
    title: "Why AI security needs measurable evidence, not assumptions",
    excerpt:
      "Traditional app security checks static code. Modern AI systems shift behavior with every prompt, retrieval update, and model release—requiring reproducible assurance.",
    category: "Research",
    date: "December 2026",
    readTime: "4 min read",
    author: "DomAiynLabs Research",
    sampleNote: "Editorial starter article — replace or sync with your CMS/Markdown pipeline.",
    content: [
      "Security reviews were originally built for deterministic software: a given input followed a predictable code path, and passing a penetration test meant a release stayed largely stable until the next code change.",
      "Foundation models and agentic workflows break that assumption. A subtle edit to a system prompt, a new PDF indexed by a RAG pipeline, or a minor provider model update can reopen jailbreak paths, weaken refusal boundaries, or leak sensitive context without changing a single line of application code.",
      "That is why DomAiynLabs approaches AI assurance as a continuous evidence loop rather than a one-time checkbox: isolate behavior in a sandbox, run adversarial red-team suites, validate blue-team defenses against exact failing traces, score responses against explicit policies, map outputs to governance frameworks, and re-run gates on every change.",
      "When security becomes measurable, legal, compliance, and engineering teams stop debating hypotheticals and ship with reviewable evidence.",
    ],
  },
  {
    slug: "introducing-koala-open-source-ai-security",
    title: "Build with Koala. Scale with Bayora.",
    excerpt:
      "Trustworthy AI shouldn’t be limited to enterprises. How our open-source security toolkit and enterprise assurance platform fit together.",
    category: "Product",
    date: "December 2026",
    readTime: "3 min read",
    author: "DomAiynLabs Engineering",
    sampleNote: "Editorial starter article — replace or sync with your CMS/Markdown pipeline.",
    content: [
      "Every engineering team shipping LLM features faces the same core threats—prompt injection, jailbreaks, accidental data exposure, and unpredictable edge-case behavior. Yet rigorous red-teaming infrastructure has historically been gated behind slow, manual enterprise engagements.",
      "Koala is our open-source commitment to making practical AI security workflows accessible to builders, researchers, and startups directly on GitHub.",
      "As organizations move from early prototypes to regulated enterprise deployments, Bayora extends that foundation with isolated sandboxes, continuous regression gates, policy scoring, and reviewer-ready compliance documentation.",
      "Start inspecting your models openly with Koala, and bring verifiable evidence to your enterprise reviews with Bayora.",
    ],
  },
];
