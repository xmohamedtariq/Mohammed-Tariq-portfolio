export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  tags: string[];
  metrics: {
    value: string;
    label: string;
  }[];
  github: string;
  leaderboard?: string;
  live: string | null;
  featured: boolean;

  problem: string;
  solution: string;
  role: string;
  architecture: string[];
  highlights: string[];
  results: string[];
  challenges: string[];
  lessons: string[];
};

export const projects: Project[] = [
  {
    slug: "aquamind-ai",
    number: "01",
    title: "AquaMind AI",
    category: "Autonomous AI Agent",
    year: "2026",

    summary:
      "An autonomous AI agent for reverse osmosis plant operations that investigates anomalies, retrieves engineering knowledge, evaluates interventions, and supports controlled maintenance decisions.",

    tags: [
      "AI Agents",
      "Python",
      "Gemini",
      "MCP",
      "SQLite",
      "Automation",
    ],

    metrics: [
      {
        value: "572",
        label: "Tests Passed",
      },
      {
        value: "100%",
        label: "Test Pass Rate",
      },
      {
        value: "7",
        label: "Tool Calls / Trace",
      },
    ],

    github: "https://github.com/xmohamedtariq/AquaMindAI-Agent",

    live:
      "https://aquamindai-agent.onrender.com/",

    featured: true,

    problem:
      "Reverse osmosis systems generate operational data continuously, but detecting degradation, investigating its cause, and selecting an appropriate response often requires manual engineering analysis across multiple sources and tools.",

    solution:
      "AquaMind AI explores how an autonomous but controlled AI agent can investigate RO operational scenarios end to end. The system combines LLM reasoning with engineering tools, verified knowledge retrieval, persistent memory, permission controls, cost tracking, and auditability.",

    role:
      "Creator and sole developer. I designed the agent architecture, implementation, MCP integration, memory layer, permission system, safety controls, evaluation traces, automated tests, deployment, and technical documentation.",

    architecture: [
      "Operational data or investigation request",
      "Plan–Act–Reflect agent loop",
      "Approved engineering tools",
      "MCP knowledge retrieval",
      "Persistent SQLite memory",
      "Permission and human-approval layer",
      "Cost tracking and audit logging",
      "Final investigation result or controlled action",
    ],

    highlights: [
      "Single-agent Plan–Act–Reflect architecture",
      "Live Gemini model integration",
      "Model Context Protocol knowledge search",
      "Persistent SQLite memory",
      "Human-in-the-loop permission tiers",
      "Task-level cost controls",
      "Hash-chained audit logging",
      "Prompt-injection protections",
      "Reproducible success and failure traces",
      "Public Vercel deployment",
    ],

    results: [
      "572 automated tests passed",
      "100% pass rate across 572 automated tests",
      "Verified seven-turn / seven-tool-call agent execution",
      "Persistent memory verified across runtime restart",
      "MCP client/server integration verified",
      "Task-level token and cost tracking validated",
    ],

    challenges: [
      "Balancing autonomous reasoning with deterministic operational safety controls",
      "Maintaining reproducible traces while using a live language model",
      "Separating genuine task failure from successful safety enforcement",
      "Preserving state across runtime restarts",
    ],

    lessons: [
      "Agent reliability requires more than strong prompting; permissions, termination conditions, auditability, evaluation, and deterministic safeguards matter.",
      "Human approval should be part of the architecture for consequential actions rather than added as an afterthought.",
      "Evaluation traces are essential for proving agent behavior instead of merely describing it.",
    ],
  },

  {
    slug: "yemen-opportunity-navigator",
    number: "02",
    title: "Yemen Opportunity Navigator",
    category: "Multilingual RAG Platform",
    year: "2026",

    summary:
      "A bilingual search tool for opportunities in Yemen. Across 30 evaluation questions, it retrieved a relevant source among the top five results for every question.",

    tags: [
      "RAG",
      "E5 Embeddings",
      "Chroma",
      "BM25",
      "Cohere",
      "Streamlit",
    ],

    metrics: [
      {
        value: "100%",
        label: "Recall@5",
      },
      {
        value: "0.9526",
        label: "RAGAS Score",
      },
      {
        value: "5,802",
        label: "Knowledge Chunks",
      },
    ],

    github:
      "https://github.com/xmohamedtariq/Yemen_Opportunity_Navigator_RAG",

    live:
      "https://yemen-opportunity-navigator.streamlit.app/",

    featured: false,

    problem:
      "Opportunities relevant to Yemeni students and professionals are distributed across many sources, making discovery slow and requiring users to search repeatedly across different websites.",

    solution:
      "A multilingual RAG application that indexes structured opportunity content and combines dense semantic retrieval with lexical retrieval, reciprocal-rank fusion, reranking, and source-backed answer generation.",

    role:
      "Sole developer. I built the ingestion and retrieval pipeline, multilingual embeddings, hybrid search, reranking, RAG evaluation, authentication features, bilingual interface, and deployment.",

    architecture: [
      "Opportunity sources",
      "Document processing and chunking",
      "5,802 indexed knowledge chunks",
      "E5 multilingual embeddings",
      "Chroma vector retrieval",
      "BM25 lexical retrieval",
      "Hybrid RRF fusion",
      "Cohere reranking",
      "Top retrieved evidence",
      "Answer generation with citations",
    ],

    highlights: [
      "Multilingual Arabic and English retrieval",
      "E5 multilingual embeddings",
      "Chroma vector database",
      "BM25 lexical search",
      "Hybrid Reciprocal Rank Fusion",
      "Cohere reranking",
      "Source citations",
      "Authentication",
      "Favorites and search history",
      "Streamlit deployment",
    ],

    results: [
      "5,802 knowledge chunks indexed",
      "30-question evaluation golden set",
      "Recall@5 = 100%",
      "RAGAS average = 0.9526",
      "Context precision = 1.000",
      "Context recall = 1.000",
      "Faithfulness = 0.9875",
    ],

    challenges: [
      "Supporting both Arabic and English retrieval consistently",
      "Balancing semantic and keyword-based retrieval",
      "Ensuring answers remain grounded in retrieved evidence",
      "Measuring retrieval quality separately from answer quality",
    ],

    lessons: [
      "Hybrid retrieval can outperform relying on dense search alone.",
      "Evaluation must test retrieval and generation independently.",
      "High-quality citations significantly improve trust in RAG systems.",
    ],
  },

  {
    slug: "madinah-crowd-prediction",
    number: "03",
    title: "Madinah Crowd Prediction",
    category: "Time-Series Forecasting",
    year: "2026",
    summary:
      "I used minute-by-minute camera counts to forecast crowds and reconstruct gaps in Madinah. My solo entry placed 89th among 459 teams in the Madinah Ethical AI competition.",
    tags: ["Time Series", "Python", "pandas", "scikit-learn"],
    metrics: [
      { value: "89/459", label: "Final Kaggle Rank" },
      { value: "0.722", label: "Private Score" },
      { value: "4,457", label: "Test Targets" },
    ],
    github: "https://github.com/xmohamedtariq/Madinah-Ethical-AI-Crowd-Prediction",
    leaderboard: "https://www.kaggle.com/competitions/MDA-Ethical-AI-KAUST-Academy/leaderboard",
    live: null,
    featured: false,

    problem:
      "A camera count is missing at 11:05. To fill a gap, the model can use the next available reading. To forecast that same count from 11:00, it can only use information available by 11:00. The competition tested both settings, including cameras hidden from view.",
    solution:
      "I selected a method for each task. For forecasts, I combined historical camera relationships with observations available at the cutoff. For gaps, I used counts on either side and patterns from nearby cameras. I kept the baseline estimate for cameras with no training history.",
    role:
      "I competed individually. I developed the prediction pipeline, compared methods on two development recordings, audited the submission files and documented which experiments helped on each task.",
    architecture: [
      "Read each target’s camera, timestamp and prediction task.",
      "Check camera history and identify which observations the task permits.",
      "Apply the task-specific model or retain the archived baseline estimate.",
      "Restore submission order and check every count and target ID.",
    ],
    highlights: [
      "Separate methods for future counts, hidden cameras and gaps in recordings.",
      "Cutoff checks across 62 sampled targets on two development recordings.",
      "A baseline fallback for 644 targets from five previously unseen cameras.",
    ],
    results: [
      "Final private leaderboard position: 89 of 459 teams, with a score of 0.722. Lower scores ranked higher.",
      "The saved production run produced 4,457 unique predictions in sample order. Every count was finite and nonnegative.",
      "On the two development recordings, average absolute error for missing counts fell from 5.87 to 5.53 people on Friday and from 4.22 to 3.99 on Saturday.",
    ],
    challenges: [
      "The local replay covered 3,719 of the 4,457 official targets. Both development recordings also informed model selection.",
      "Hidden-camera forecasting improved on Friday and worsened on Saturday, making the per-recording comparison important.",
    ],
    lessons: [
      "The information available at prediction time determines how to validate a forecast. A reading that helps fill yesterday’s gap would reveal the future in a live forecast.",
    ],
  },

  {
    slug: "house-price-prediction-aden",
    number: "04",
    title: "House Price Prediction — Aden City",
    category: "Machine Learning · Data Analytics",
    year: "2025",

    summary:
      "A supervised machine learning regression project for estimating residential property prices in Aden using structured housing features and a reproducible scikit-learn pipeline.",

    tags: [
      "Machine Learning",
      "Python",
      "pandas",
      "scikit-learn",
      "Regression",
    ],

    metrics: [
      {
        value: "0.984",
        label: "R² Score",
      },
      {
        value: "120",
        label: "Properties",
      },
      {
        value: "5",
        label: "Features",
      },
    ],

    github:
      "https://github.com/xmohamedtariq/House-Price-Prediction-in-Aden-City",

    live: null,

    featured: false,

    problem:
      "Property price estimation is influenced by multiple features including size, rooms, age, and location. This project explores a structured machine learning approach using locally relevant housing data from Aden.",

    solution:
      "An end-to-end supervised regression workflow that loads and preprocesses housing data, encodes categorical information, trains a Linear Regression baseline, evaluates predictions, and visualizes actual versus predicted prices.",

    role:
      "Sole developer. I developed the Python data-processing, regression, evaluation, prediction, and visualization workflow.",

    architecture: [
      "Aden housing dataset",
      "Data cleaning",
      "Feature preparation",
      "District encoding",
      "80/20 train-test split",
      "Linear Regression",
      "Test-set predictions",
      "MAE / MSE / RMSE / R² evaluation",
      "Actual vs predicted visualization",
    ],

    highlights: [
      "120-property dataset",
      "Five predictive features",
      "Reproducible train/test split",
      "Regression evaluation with multiple metrics",
      "Actual vs predicted visualization",
      "Locally relevant Aden dataset",
    ],

    results: [
      "R² ≈ 0.98395 on the project test split",
      "MAE ≈ 3,836.66",
      "RMSE ≈ 4,416.94",
      "96 training records",
      "24 test records",
    ],

    challenges: [
      "Working with a relatively small dataset",
      "Representing categorical district information",
      "Avoiding overclaiming performance from a limited dataset",
    ],

    lessons: [
      "Strong test-set metrics do not automatically imply production-level real-estate valuation accuracy.",
      "A baseline model provides a useful reference before comparing more complex algorithms.",
      "Real-world deployment would require larger datasets, stronger categorical encoding, cross-validation, and external validation.",
    ],
  },

  {
    slug: "yemen-opportunities-portal",
    number: "05",
    title: "Yemen Opportunities Portal",
    category: "Bilingual Web Application · PWA",
    year: "2026",

    summary:
      "A bilingual opportunity discovery platform with search, filtering, favorites, deadline information, Arabic RTL support, responsive design, and offline PWA capabilities.",

    tags: [
      "JavaScript",
      "PWA",
      "Responsive Design",
      "Bilingual UI",
      "RTL",
      "GitHub Pages",
    ],

    metrics: [
      {
        value: "50",
        label: "Opportunities",
      },
      {
        value: "43",
        label: "Unique Sources",
      },
      {
        value: "360px",
        label: "Mobile Ready",
      },
    ],

    github:
      "https://github.com/xmohamedtariq/yemen-opportunities-portal",

    live:
      "https://xmohamedtariq.github.io/yemen-opportunities-portal/",

    featured: false,

    problem:
      "Opportunity information is often scattered and difficult to browse efficiently, especially when users need bilingual content, filtering, deadlines, and mobile access.",

    solution:
      "A responsive Arabic/English Progressive Web Application that organizes curated opportunities into a searchable and filterable interface with favorites, deadlines, RTL support, and offline access.",

    role:
      "Sole developer. I built the opportunity data structure, bilingual user experience, search and filtering, favorites, deadline presentation, responsive design, offline PWA behavior, and GitHub Pages deployment.",

    architecture: [
      "Curated opportunity dataset",
      "Structured opportunity metadata",
      "Search and filtering",
      "Favorites",
      "Deadline handling",
      "Arabic / English interface",
      "RTL / LTR presentation",
      "PWA and offline layer",
      "GitHub Pages deployment",
    ],

    highlights: [
      "Arabic and English interface",
      "RTL support",
      "Responsive mobile experience",
      "Search and filtering",
      "Favorites",
      "Deadline information",
      "Offline PWA support",
      "No unsafe innerHTML usage",
    ],

    results: [
      "50 curated opportunities",
      "43 unique sources",
      "Responsive behavior verified at 360px",
      "Offline PWA functionality",
      "Public GitHub Pages deployment",
    ],

    challenges: [
      "Maintaining a consistent interface across Arabic RTL and English LTR layouts",
      "Designing for small mobile screens",
      "Providing useful offline behavior",
    ],

    lessons: [
      "Product quality includes accessibility, responsiveness, offline behavior, and localization—not only application logic.",
      "Bilingual interfaces require structural RTL considerations rather than simple text translation.",
    ],
  },
  {
    slug: "iftarbalance",
    number: "06",
    title: "IftarBalance",
    category: "Decision Support & Logistics",
    year: "2026",
    summary: "A bilingual tool for coordinating surplus iftar meals, reallocating deliveries after cancellations, and recording verified handovers before Maghrib.",
    tags: ["Constraint Optimization", "Geospatial Planning", "Bilingual UX", "Operational Analytics"],
    metrics: [
      { value: "125", label: "Meals requested in the demo" },
      { value: "140", label: "Meals available in the demo" },
      { value: "4", label: "Volunteer cancellation scenarios" },
    ],
    github: "https://github.com/xmohamedtariq/Iftar-Balance",
    live: "https://iftar-balance.onrender.com/",
    featured: true,
    problem: "Food donors and recipients have different handover windows, capacity limits and deadlines. A volunteer cancellation can disrupt a feasible plan even when the total food supply exceeds demand.",
    solution: "IftarBalance compares feasible assignments under those constraints and recalculates coverage when a volunteer drops out. The coordinator reviews the result, approves dispatch and records the handover separately.",
    role: "I built the bilingual planning experience, the allocation and replanning workflow, and the public demonstration for the Ramadan Global Buildathon 2026 Social Good track.",
    architecture: [
      "Record offers, requirements, available volunteers and time windows.",
      "Compare feasible assignments under capacity and delivery constraints.",
      "Recalculate planned coverage after a cancellation and surface remaining gaps.",
      "Approve dispatch and confirm handover as separate steps.",
    ],
    highlights: ["Arabic and English workspace", "Operational map and coverage view", "Public replay with four cancellation scenarios"],
    results: [
      "In the documented fictional example, the sequential reference plans 85 meals and IftarBalance plans all 125.",
      "After volunteer A cancels, the plan covers 90 meals and leaves a shelter shortfall of 25.",
      "After volunteer D cancels, the plan covers 110 meals and covers the shelter in full.",
    ],
    challenges: ["Keeping planned, dispatched and handed-over meals distinct.", "Showing which site still has a shortfall after the plan changes."],
    lessons: ["Total coverage and the location of a shortfall both matter to a coordinator."],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}