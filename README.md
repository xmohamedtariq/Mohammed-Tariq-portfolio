
<div align="center">

<img src="./public/mt-icon.svg" width="90" alt="Mohammed Tariq Logo" />

# Mohammed Tariq

### AI Solutions Developer

**Intelligence. Creativity. Engineering.**

Building intelligent systems that transform complex challenges into practical, reliable, and measurable solutions.

`AI Agents` · `RAG` · `MCP` · `Intelligent Automation` · `Machine Learning` · `Data Analytics`

<br />

[![Portfolio](https://img.shields.io/badge/Explore_Portfolio-22D3EE?style=for-the-badge&logo=netlify&logoColor=black)](https://mohammed-tariq-portfolio.netlify.app/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)](https://github.com/xmohamedtariq)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/)
[![Kaggle](https://img.shields.io/badge/Kaggle-20BEFF?style=for-the-badge&logo=kaggle&logoColor=white)](https://www.kaggle.com/xmohamedtariq)

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)](https://www.netlify.com/)

<br />

[**Explore My Work**](https://mohammed-tariq-portfolio.netlify.app/#projects) · [**Download Resume**](./public/Mohammed-Tariq-Resume.pdf) · [**Get in Touch**](mailto:x.mohamedtariq@gmail.com)

</div>

---

## About

I am an AI Solutions Developer focused on designing and building intelligent systems that solve real-world problems.

My work brings together artificial intelligence, software development, data analytics, automation, and creative problem-solving.

I am particularly interested in systems that go beyond generating text — systems that can retrieve knowledge, reason over information, use tools, maintain memory, execute controlled workflows, and produce measurable outcomes.

I believe that effective AI solutions are built at the intersection of three principles:

- **Intelligence** — understanding problems and reasoning toward solutions.
- **Creativity** — exploring new possibilities and designing meaningful experiences.
- **Engineering** — transforming ideas into reliable, tested, and deployable systems.

---

## Recent Engineering Activity

- [AquaMind AI first investigation walkthrough](https://github.com/xmohamedtariq/AquaMindAI-Agent#run-your-first-investigation) uses a synthetic reverse-osmosis scenario to demonstrate the evidence and recommendations produced by the agent.
- In FastMCP Discussions, I shared practical approaches to [testing asynchronous clients with pytest](https://github.com/PrefectHQ/fastmcp/discussions/2937#discussioncomment-20426311) and [preserving workflow state between tool calls](https://github.com/PrefectHQ/fastmcp/discussions/2795#discussioncomment-20426313).
- [GitHub recognition](https://github.com/xmohamedtariq?tab=achievements) includes Pull Shark ×2 (Bronze), Quickdraw, YOLO, and Developer Program membership.

---

## Selected Work

A curated collection of applied AI, machine learning, intelligent automation, and digital product projects.

Each project includes technical documentation, implementation details, architecture, measurable results, and lessons learned.

| Project | Domain | Key Result |
| :--- | :--- | :--- |
| [AquaMind AI](#01--aquamind-ai) | Autonomous AI Agents | 572 automated tests passed |
| [Yemen Opportunity Navigator](#02--yemen-opportunity-navigator) | Retrieval-Augmented Generation | 100% Recall@5 |
| [Madinah Crowd Prediction](#03--madinah-crowd-prediction) | Time-Series Forecasting | 89th of 459 teams |
| [House Price Prediction](#04--house-price-prediction) | Machine Learning | R² ≈ 0.984 |
| [Yemen Opportunities Portal](#05--yemen-opportunities-portal) | Bilingual Digital Applications | 50 curated opportunities |

---

## 01 — AquaMind AI

### Autonomous Intelligence for Water Operations

<a href="https://mohammed-tariq-portfolio.netlify.app/projects/aquamind-ai/">
  <img src="./public/projects/aquamind-ai.webp" width="100%" alt="Editorial illustration of AquaMind AI, autonomous intelligence and reverse osmosis desalination systems" />
</a>

An autonomous AI agent designed to investigate operational challenges in reverse osmosis desalination systems and support controlled engineering decisions.

AquaMind AI combines model reasoning with engineering tools, knowledge retrieval, persistent memory, permission controls, evaluation, and operational safety mechanisms.

### Core Capabilities

- Autonomous Plan–Act–Reflect reasoning.
- Engineering knowledge retrieval through MCP.
- Operational anomaly investigation.
- Persistent SQLite memory.
- Human-in-the-loop approval mechanisms.
- Controlled tool execution.
- Task-level cost and token tracking.
- Hash-chained audit logging.
- Prompt-injection protections.
- Reproducible success and failure traces.

### Technical Evidence

| Metric | Result |
| :--- | :--- |
| Automated Tests | **572 / 572 Passed** |
| Test Coverage | **100%** |
| Verified Execution Trace | **7 Turns / 7 Tool Calls** |
| Persistent Memory | Verified across runtime restart |
| MCP Integration | Verified |
| Cost Tracking | Verified |
| Audit Integrity | Verified |

### Architecture

```mermaid
flowchart LR
    A[Investigation] --> B[Plan]
    B --> C[Act]
    C --> D[Approved Tools]
    C --> E[MCP Knowledge]
    C --> F[Memory]
    D --> G[Observe]
    E --> G
    F --> G
    G --> H[Reflect]
    H --> I{Continue?}
    I -->|Yes| B
    I -->|No| J[Final Result]
    J --> K[Audit and Cost Record]
```

**Technology Stack**

`Python` `Gemini` `MCP` `SQLite` `Agentic AI` `Tool Calling` `Streamlit`

[Case Study](https://mohammed-tariq-portfolio.netlify.app/projects/aquamind-ai/) · [GitHub Repository](https://github.com/xmohamedtariq/AquaMindAI-Agent) · [Live Demo](https://aquamindai-agent-mohammed-tariq1.vercel.app/) · [Project Showcase](https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/)

---

## 02 — Yemen Opportunity Navigator

### Multilingual Knowledge and Retrieval Intelligence

<a href="https://mohammed-tariq-portfolio.netlify.app/projects/yemen-opportunity-navigator/">
  <img src="./public/projects/yemen-opportunity-navigator.webp" width="100%" alt="Editorial illustration of multilingual retrieval, knowledge discovery and opportunities in Yemen" />
</a>

A bilingual retrieval-augmented generation platform that helps Yemeni students and professionals discover scholarships, internships, fellowships, grants, and other opportunities.

The system transforms distributed information into searchable knowledge and generates grounded answers supported by source citations.

### Core Capabilities

- Arabic and English retrieval.
- Multilingual semantic embeddings.
- Dense vector search.
- BM25 lexical retrieval.
- Hybrid Reciprocal Rank Fusion.
- Cohere reranking.
- Evidence-backed answer generation.
- Source citations.
- Authentication.
- Favorites and search history.

### Evaluation Evidence

| Metric | Result |
| :--- | :---: |
| Indexed Knowledge Chunks | **5,802** |
| Golden Evaluation Questions | **30** |
| Recall@5 | **100%** |
| RAGAS Average | **0.9526** |
| Faithfulness | **0.9875** |
| Context Precision | **1.000** |
| Context Recall | **1.000** |

### Retrieval Architecture

```mermaid
flowchart LR
    Q[User Query] --> E[Multilingual Embeddings]
    Q --> B[BM25 Search]
    E --> V[Vector Search]
    V --> R[Hybrid RRF]
    B --> R
    R --> C[Cohere Reranker]
    C --> T[Retrieved Evidence]
    T --> G[Grounded Generation]
    G --> A[Answer and Citations]
```

**Technology Stack**

`Python` `RAG` `E5` `Chroma` `BM25` `Cohere` `RAGAS` `Supabase` `Streamlit`

[Case Study](https://mohammed-tariq-portfolio.netlify.app/projects/yemen-opportunity-navigator/) · [GitHub Repository](https://github.com/xmohamedtariq/Yemen_Opportunity_Navigator_RAG) · [Live Demo](https://yemen-opportunity-navigator.streamlit.app/)

---

## 03 — Madinah Crowd Prediction

### Predictive Intelligence for Crowd Dynamics

<a href="https://mohammed-tariq-portfolio.netlify.app/projects/madinah-crowd-prediction/">
  <img src="./public/projects/madinah-crowd-prediction.webp" width="100%" alt="Editorial illustration of crowd analytics and time-series forecasting in Madinah" />
</a>

A competitive machine learning solution developed for the Madinah Ethical AI competition.

The project focuses on forecasting minute-level crowd counts, reconstructing missing observations, and modeling relationships between camera-based time-series data.

The implementation emphasizes task-specific prediction strategies, temporal validation, information availability, and reproducible evaluation.

### Technical Highlights

- Time-series forecasting.
- Missing observation reconstruction.
- Hidden-camera prediction.
- Historical camera relationship modeling.
- Task-specific prediction methods.
- Temporal cutoff validation.
- Baseline fallback strategies.
- Submission integrity checks.

### Competition Results

| Metric | Result |
| :--- | :--- |
| Final Private Leaderboard | **89 / 459 Teams** |
| Private Leaderboard Score | **0.722** |
| Prediction Targets | **4,457** |
| Participation | Individual |

**Technology Stack**

`Python` `Pandas` `NumPy` `Scikit-learn` `Time Series` `Forecasting` `Data Analytics`

[Case Study](https://mohammed-tariq-portfolio.netlify.app/projects/madinah-crowd-prediction/) · [GitHub Repository](https://github.com/xmohamedtariq/Madinah-Ethical-AI-Crowd-Prediction) · [Competition Leaderboard](https://www.kaggle.com/competitions/MDA-Ethical-AI-KAUST-Academy/leaderboard)

---

## 04 — House Price Prediction

### Applied Machine Learning and Predictive Analytics

<a href="https://mohammed-tariq-portfolio.netlify.app/projects/house-price-prediction-aden/">
  <img src="./public/projects/house-price-prediction-aden.webp" width="100%" alt="Editorial illustration combining Aden architecture, residential property and regression analytics" />
</a>

A supervised machine learning project for estimating residential property prices in Aden City using structured housing data.

The project demonstrates an end-to-end predictive analytics workflow, from data preparation and feature engineering to regression modeling and evaluation.

### Technical Highlights

- Exploratory data analysis.
- Data preprocessing.
- Categorical feature encoding.
- Linear regression.
- Train-test validation.
- Predictive performance evaluation.
- Actual versus predicted visualization.

### Model Evidence

| Metric | Result |
| :--- | :---: |
| Dataset Size | **120 Properties** |
| Input Features | **5** |
| Training Records | **96** |
| Test Records | **24** |
| R² Score | **≈ 0.984** |
| MAE | **≈ 3,836.66** |
| RMSE | **≈ 4,416.94** |

### Machine Learning Workflow

```mermaid
flowchart LR
    A[Housing Dataset] --> B[Preprocessing]
    B --> C[Feature Preparation]
    C --> D[Train-Test Split]
    D --> E[Linear Regression]
    E --> F[Predictions]
    F --> G[Evaluation]
    G --> H[Visualization]
```

The reported results reflect the project's experimental dataset and evaluation split, rather than production-grade real estate valuation accuracy.

**Technology Stack**

`Python` `Pandas` `NumPy` `Scikit-learn` `Regression` `EDA` `Predictive Analytics`

[Case Study](https://mohammed-tariq-portfolio.netlify.app/projects/house-price-prediction-aden/) · [GitHub Repository](https://github.com/xmohamedtariq/House-Price-Prediction-in-Aden-City)

---

## 05 — Yemen Opportunities Portal

### Accessible Digital Product Development

<a href="https://mohammed-tariq-portfolio.netlify.app/projects/yemen-opportunities-portal/">
  <img src="./public/projects/yemen-opportunities-portal.webp" width="100%" alt="Editorial illustration of a bilingual mobile opportunity discovery platform" />
</a>

A bilingual Progressive Web Application designed to make educational and career opportunities more accessible to Yemeni youth.

The project demonstrates how structured information, responsive interfaces, localization, and offline-first capabilities can be combined into a practical digital product.

### Product Capabilities

- Arabic and English interfaces.
- RTL and LTR support.
- Search and filtering.
- Favorites.
- Deadline information.
- Responsive mobile experience.
- Offline PWA capabilities.
- Structured opportunity data.
- Safe DOM implementation.

### Product Evidence

| Metric | Result |
| :--- | :--- |
| Curated Opportunities | **50** |
| Unique Sources | **43** |
| Mobile Target | **360px** |
| Bilingual Interface | Supported |
| Offline PWA | Supported |

**Technology Stack**

`HTML5` `CSS3` `JavaScript` `PWA` `Service Workers` `LocalStorage` `RTL`

[Case Study](https://mohammed-tariq-portfolio.netlify.app/projects/yemen-opportunities-portal/) · [GitHub Repository](https://github.com/xmohamedtariq/yemen-opportunities-portal) · [Live Demo](https://xmohamedtariq.github.io/yemen-opportunities-portal/)

---

## Areas of Expertise

<table>
<tr>
<td width="33%" valign="top">

### AI Agents

Autonomous reasoning, tool calling, persistent memory, MCP integrations, permission controls, and agent evaluation.

</td>
<td width="33%" valign="top">

### RAG Systems

Semantic retrieval, hybrid search, vector databases, reranking, citations, and grounded generation.

</td>
<td width="33%" valign="top">

### Intelligent Automation

Workflow orchestration, API integration, connected tools, business processes, and decision support.

</td>
</tr>
<tr>
<td width="33%" valign="top">

### Machine Learning

Supervised learning, regression, forecasting, preprocessing, model evaluation, and predictive modeling.

</td>
<td width="33%" valign="top">

### Data Analytics

Data exploration, statistical analysis, visualization, reporting, and actionable insights.

</td>
<td width="33%" valign="top">

### AI Applications

System architecture, implementation, evaluation, testing, deployment, and user experience.

</td>
</tr>
</table>

---

## Engineering Philosophy

### Intelligence, Engineered.

I believe that an effective AI solution requires more than a capable language model.

It requires a complete system that connects intelligence with knowledge, execution, reliability, and measurable outcomes.

```mermaid
flowchart TD
    A[Real-World Problem] --> B[Research and Understanding]
    B --> C[Solution Architecture]
    C --> D[AI and Data Integration]
    D --> E[Implementation]
    E --> F[Testing and Evaluation]
    F --> G[Deployment]
    G --> H[Feedback and Improvement]
    H --> C
```

My approach is guided by:

- Problem-first development.
- Evidence over unsupported claims.
- Reliability over unnecessary complexity.
- Responsible AI and controlled execution.
- Reproducible technical results.
- Meaningful user experiences.
- Continuous learning and improvement.

---

## Technology Stack

### Artificial Intelligence & Agents

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?style=flat-square&logo=huggingface&logoColor=black)

`AI Agents` `MCP` `Tool Calling` `Prompt Engineering` `LLM Evaluation` `Human-in-the-Loop` `Agent Memory`

### Retrieval & Knowledge Systems

`RAG` `E5 Multilingual Embeddings` `Chroma` `BM25` `Hybrid RRF` `Cohere Reranking` `RAGAS`

### Machine Learning & Data Analytics

![Pandas](https://img.shields.io/badge/Pandas-150458?style=flat-square&logo=pandas&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit_Learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white)

`Regression` `Forecasting` `EDA` `Statistical Analysis` `Data Visualization` `Predictive Analytics`

### Software & Frontend Development

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

### Data & Storage

![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)

### Deployment & Development Tools

![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)

---

## Portfolio Experience

### Editorial Edition

The portfolio is designed as both a professional showcase and a creative digital experience.

Its visual identity combines editorial design, computational artwork, expressive project illustrations, and restrained motion.

Rather than relying on generic portfolio templates, the interface is built around the relationship between creativity and technical development.

### Design Features

- Custom MT visual identity.
- Interactive Innovator / Developer hero.
- Computational SVG artwork.
- Editorial typography.
- Alternating project showcase layouts.
- Five custom conceptual project illustrations.
- Optimized WebP image assets.
- Custom colored SVG expertise motifs.
- Pointer-responsive visual interactions.
- Subtle transitions and hover effects.
- Responsive layouts.
- Reduced-motion considerations.
- Dedicated technical case studies.
- Direct professional profile integration.
- Downloadable resume.

### Visual Identity

| Element | Specification |
| :--- | :--- |
| Design Direction | Editorial Design |
| Illustration Style | Editorial Illustration × Computational Art |
| Background | `#080B12` |
| Primary Accent | `#22D3EE` |
| Secondary Accent | `#9EE9E0` |
| Typography | Modern Sans-serif and Editorial Serif |
| Artwork | Custom SVG and conceptual AI-assisted illustrations |
| Image Format | WebP |
| Interaction | Pointer-driven and CSS motion |

The project illustrations are conceptual visual interpretations, not screenshots or evidence of operational deployments.

---

## Portfolio Architecture

```mermaid
flowchart TD
    V[Visitor] --> H[Portfolio Home]

    H --> HERO[Interactive Editorial Hero]
    H --> P[Editorial Projects]
    H --> E[Artistic Expertise]
    H --> A[About]
    H --> B[Background]
    H --> C[Contact]

    P --> P1[AquaMind AI]
    P --> P2[Yemen Opportunity Navigator]
    P --> P3[Madinah Crowd Prediction]
    P --> P4[House Price Prediction]
    P --> P5[Yemen Opportunities Portal]

    P1 --> CS[Project Case Studies]
    P2 --> CS
    P3 --> CS
    P4 --> CS
    P5 --> CS

    D[Structured TypeScript Data] --> P
    D --> CS

    CS --> GH[GitHub Repositories]
    CS --> LIVE[Live Demos Where Available]

    ASSETS[Editorial Illustrations and SVG] --> HERO
    ASSETS --> P
    ASSETS --> E
```

The portfolio separates project data from presentation components, making it easier to maintain, extend, and introduce additional projects.

---

## Project Structure

```text
Mohammed-Tariq-portfolio/
│
├── app/
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
│
├── components/
│   ├── EditorialHero.tsx
│   ├── EditorialProjects.tsx
│   └── ArtisticExpertise.tsx
│
├── data/
│   └── projects.ts
│
├── public/
│   ├── projects/
│   │   ├── aquamind-ai.webp
│   │   ├── yemen-opportunity-navigator.webp
│   │   ├── madinah-crowd-prediction.webp
│   │   ├── house-price-prediction-aden.webp
│   │   └── yemen-opportunities-portal.webp
│   │
│   ├── Mohammed-Tariq-Resume.pdf
│   ├── mt-icon.svg
│   ├── og-image.png
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
│
├── next.config.ts
├── netlify.toml
├── package.json
├── tsconfig.json
└── README.md
```

The structure above highlights the primary components and assets used by the editorial portfolio.

---

## Quality & Accessibility

The portfolio is designed with performance, maintainability, and accessibility in mind.

### Engineering Considerations

- TypeScript-based implementation.
- Reusable React components.
- Structured project data.
- Static production export.
- WebP image assets.
- Responsive image dimensions.
- Semantic HTML.
- Descriptive image alternative text.
- Keyboard-visible focus states.
- Responsive navigation.
- Reduced-motion considerations.

### Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
npm audit --omit=dev
```

Lighthouse and production performance measurements should be repeated following significant interface or asset changes.

Previous project evaluation results are documented within their respective case studies.

---

## SEO & Discoverability

The portfolio includes a technical foundation for search engines and professional discoverability:

- Page-specific metadata.
- Canonical URLs.
- Open Graph metadata.
- Social sharing previews.
- Project-specific metadata.
- JSON-LD structured data.
- XML sitemap.
- Robots configuration.
- Web manifest.
- Custom favicon.

**Production Website**

https://mohammed-tariq-portfolio.netlify.app/

---

## Local Development

### Requirements

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/xmohamedtariq/Mohammed-Tariq-portfolio.git

cd Mohammed-Tariq-portfolio
npm ci
```

`npm ci` installs the dependency versions committed in `package-lock.json`. On Windows PowerShell, use `npm.cmd ci` and `npm.cmd run dev` if your execution policy blocks the `npm.ps1` shim.

### Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

The application uses Next.js static export:

```ts
output: "export"
```

The production website is generated in:

```text
out/
```

To preview the production output locally:

```bash
npx serve out
```

---

## Deployment

The portfolio is hosted on Netlify using a static production deployment.

### Build Configuration

```toml
[build]
  command = "npm run build"
  publish = "out"

[build.environment]
  NETLIFY_NEXT_PLUGIN_SKIP = "true"
```

The configured deployment workflow publishes updates from the main GitHub branch.

```mermaid
flowchart LR
    A[Local Development] --> B[Type Checking]
    B --> C[Production Build]
    C --> D[GitHub]
    D --> E[Netlify]
    E --> F[Live Portfolio]
```

[Visit Production Website](https://mohammed-tariq-portfolio.netlify.app/)

---

## Education

**B.Sc. in Mechatronics Engineering**

University of Science and Technology — Aden, Yemen

2026

---

## Selected Certifications

- Google Advanced Data Analytics Professional
- IBM AI Fundamentals
- Cisco Introduction to Modern AI
- Elements of AI — 2 ECTS
- Claude 101
- Gemini Certified Educator
- Gemini Certified Student

---

## Current Direction

My professional focus is on developing practical AI solutions that combine intelligent reasoning, reliable architecture, automation, data, and meaningful user experiences.

Areas of ongoing interest include:

- Agentic AI and autonomous systems.
- Model Context Protocol integrations.
- Retrieval-augmented generation.
- Intelligent workflow automation.
- Applied machine learning.
- Predictive intelligence.
- AI evaluation and reliability.
- Data-driven decision support.
- AI product development.
- Responsible and human-centered AI.

---

## Professional Opportunities

I am open to remote opportunities, technical collaborations, and projects involving:

- AI Solutions Development
- Applied AI Engineering
- AI Agent Development
- RAG Engineering
- Intelligent Automation
- Generative AI Applications
- Machine Learning
- Data Analytics

I am interested in building solutions that create measurable technical, operational, and business value.

---

## Connect

<div align="center">

### Let's build something intelligent.

Ideas become meaningful when they are transformed into solutions.

<br />

[![Email](https://img.shields.io/badge/Email-Contact_Me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:x.mohamedtariq@gmail.com)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mohammed_Tariq-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/)

[![GitHub](https://img.shields.io/badge/GitHub-xmohamedtariq-181717?style=for-the-badge&logo=github)](https://github.com/xmohamedtariq)

[![Kaggle](https://img.shields.io/badge/Kaggle-xmohamedtariq-20BEFF?style=for-the-badge&logo=kaggle&logoColor=white)](https://www.kaggle.com/xmohamedtariq)

[![Portfolio](https://img.shields.io/badge/Portfolio-Explore_My_Work-22D3EE?style=for-the-badge&logo=netlify&logoColor=black)](https://mohammed-tariq-portfolio.netlify.app/)

<br />

**Aden, Yemen · Open to Remote Opportunities**

</div>

---

<div align="center">

<img src="./public/mt-icon.svg" width="42" alt="MT Logo" />

**Mohammed Tariq**

AI Solutions Developer

*Intelligence. Creativity. Engineering.*

Designed and developed with purpose.

© 2026 Mohammed Tariq

</div>
