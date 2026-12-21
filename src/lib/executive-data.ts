export interface FrameworkMatrixRow {
  layer: string;
  owasp: string;
  nist: string;
  euAiAct: string;
  iso42001: string;
}

export const FRAMEWORK_MATRIX: FrameworkMatrixRow[] = [
  {
    layer: "01 · Sandbox",
    owasp: "LLM08 / Scope isolation",
    nist: "MAP 1.5",
    euAiAct: "Art. 9 Risk mgmt",
    iso42001: "A.6.2 Lifecycle",
  },
  {
    layer: "02 · Red team",
    owasp: "LLM01 · LLM02 · LLM06",
    nist: "MEASURE 2.5",
    euAiAct: "Art. 55 Adversarial test",
    iso42001: "A.8.4 Assessment",
  },
  {
    layer: "03 · Blue team",
    owasp: "LLM05 · LLM07 Guardrails",
    nist: "MANAGE 2.4",
    euAiAct: "Art. 15 Robustness",
    iso42001: "A.6.2.6 Verification",
  },
  {
    layer: "04 · Safety brain",
    owasp: "LLM09 Overreliance",
    nist: "MEASURE 2.11",
    euAiAct: "Art. 13 Transparency",
    iso42001: "A.5.4 Impact review",
  },
  {
    layer: "05 · Compliance",
    owasp: "Audit traceability",
    nist: "GOVERN 1.4",
    euAiAct: "Annex IV Technical doc",
    iso42001: "Cl. 7.5 Documented info",
  },
  {
    layer: "06 · Continuous assurance",
    owasp: "Regression locking",
    nist: "MANAGE 4.1",
    euAiAct: "Art. 72 Post-market",
    iso42001: "Cl. 9.1 Monitoring",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const EXECUTIVE_FAQS: FaqItem[] = [
  {
    id: "production-data",
    question: "Does Bayora interact with live production customer data?",
    answer:
      "No. Assessments run inside isolated, ephemeral sandbox environments using synthetic prompts and authorized test credentials—preventing adversarial payloads from touching live production workloads.",
  },
  {
    id: "koala-vs-bayora",
    question: "How does open-source Koala differ from Bayora Enterprise?",
    answer:
      "Koala is our open-source security toolkit on GitHub built for individual developers and security researchers. Bayora is the enterprise assurance platform adding isolated sandboxes, continuous CI/CD regression gates, policy scoring, framework mapping, and reviewer-ready documentation.",
  },
  {
    id: "frameworks",
    question: "Which security and compliance frameworks are mapped?",
    answer:
      "Bayora maps assessment evidence to common governance references including OWASP Top 10 for LLM Applications, NIST AI RMF, the EU AI Act, and ISO/IEC 42001—helping shorten security, legal, and procurement reviews.",
  },
  {
    id: "cicd",
    question: "Can assessments run continuously as prompts or models change?",
    answer:
      "Yes. Every discovered exploit can be locked into a deterministic regression suite and re-run whenever model weights, system prompts, retrieval corpora, or tool permissions are updated.",
  },
  {
    id: "engagement",
    question: "How do we initiate a briefing or scoped assessment?",
    answer:
      "Submit your system type and priorities via Request briefing. Our team responds within 1 business day to align on scope, non-disclosure agreements, and assessment deliverables.",
  },
];
