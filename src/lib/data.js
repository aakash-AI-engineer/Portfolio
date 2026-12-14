export const PROFILE = {
  name: "Aakash Karthikairaja",
  short: "AAKASH",
  role: "AI Engineer & Creative Developer",
  tagline: "AI & Machine Learning Engineer | Ex-Amazon | Full-Stack & 3D Web Developer",
  email: "aakashkarthi66@gmail.com",
  github: "https://github.com/aakash-AI-engineer",
  linkedin: "https://www.linkedin.com/in/aakashkarthikairaja06",
  resume: "/resume.pdf",
  whatsapp:
    "https://wa.me/919597604885?text=Hi%20Aakash,%20I%20saw%20your%203D%20portfolio%20and%20want%20to%20discuss%20a%20project",
  status: "Available for Freelance & Full-Time Roles",
  location: "Chennai, Tamil Nadu, India",
};

export const CHAPTERS = [
  { id: "00", label: "THE PROTAGONIST", shortLabel: "HERO", target: "#ch-00" },
  { id: "01", label: "EXPERIENCE", shortLabel: "EXP", target: "#ch-01" },
  { id: "02", label: "AI & 3D ARSENAL", shortLabel: "ARSENAL", target: "#ch-02" },
  { id: "03", label: "FEATURED BUILDS", shortLabel: "BUILDS", target: "#ch-03" },
  { id: "04", label: "RESEARCH & EDUCATION", shortLabel: "RESEARCH", target: "#ch-04" },
  { id: "05", label: "INITIATE CONTACT", shortLabel: "CONTACT", target: "#ch-05" },
];

export const HERO_CARDS = [
  { label: "Python", color: "#22d3ee", depth: 30, x: 5, y: 54, delay: 0 },
  { label: "LangChain", color: "#8b5cf6", depth: 22, x: 16, y: 60, delay: 0.9 },
  { label: "PyTorch", color: "#f43f5e", depth: 44, x: 25, y: 69, delay: 0.5 },
  { label: "React", color: "#22d3ee", depth: 20, x: 64, y: 20, delay: 0.4 },
  { label: "FastAPI", color: "#22d3ee", depth: 36, x: 82, y: 56, delay: 0.2 },
  { label: "Claude", color: "#8b5cf6", depth: 26, x: 77, y: 67, delay: 1.0 },
  { label: "Docker", color: "#10b981", depth: 42, x: 68, y: 77, delay: 1.3 },
];

export const STATS = [
  { value: "3+", label: "Production AI systems" },
  { value: "Ex-Amazon", label: "ML Data Associate" },
  { value: "Published", label: "IEEE/NIT Researcher" },
];

export const EXPERIENCE = [
  {
    company: "Amazon Development Centre",
    role: "Machine Learning Data Associate II",
    team: "AGI Data Services · Chennai",
    period: "MAR 2025 — NOV 2025",
    description:
      "Contributed to multi-million-token LLM training-data pipelines supporting Amazon Nova and Claude model datasets, while optimizing production RAG workflows and hallucination evaluation.",
    highlights: [
      "Built and optimized LangChain + vector database RAG workflows, cutting document retrieval latency by 40%.",
      "Implemented programmatic integrity checks and output validation, reducing model hallucinations by 22%.",
      "Developed Python benchmarking scripts (+35% faster evaluation) and automated GitLab CI + Docker ingestion (2+ weeks shorter retraining cycles).",
    ],
    tags: ["Amazon Nova & Claude", "RAG Pipelines", "LLM Evaluation", "GitLab CI & Docker"],
    accent: "#22d3ee",
  },
  {
    company: "Snorkel AI",
    role: "Expert Contributor",
    team: "Project Otter · Remote",
    period: "CONTRIBUTOR",
    description:
      "Authored and solved complex machine-learning engineering benchmark tasks inside isolated Docker sandboxes to evaluate frontier model reasoning.",
    highlights: [
      "Built deterministic verification harnesses covering multi-step ML debugging, model training, and data-pipeline edge cases.",
      "Reviewed and validated complex code reasoning paths inside reproducible containerized environments.",
    ],
    tags: ["ML Benchmarks", "Docker Sandboxes", "Task Authoring"],
    accent: "#8b5cf6",
  },
  {
    company: "Brainvoice.ai",
    role: "Associate Developer (AI & Software)",
    team: "Core Engineering · Chennai",
    period: "OCT 2023 — JAN 2025",
    description:
      "Architected and deployed Python conversational intelligence, speech analytics workflows, and scalable ML backend pipelines alongside senior engineers.",
    highlights: [
      "Deployed ML-driven algorithmic targeting workflows that reduced lead-generation expenses by 96%.",
      "Modernized legacy reporting systems and cloud infrastructure, cutting operational overhead and compute costs by 30%.",
    ],
    tags: ["Conversational AI", "Speech Analytics", "Python Backends", "Cloud Optimization"],
    accent: "#10b981",
  },
];

export const SKILL_CATEGORIES = [
  {
    name: "Generative AI & LLMs",
    color: "#22d3ee",
    items: [
      "RAG Architecture",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "MCP",
      "Claude 3.5 / 3.7",
      "Amazon Nova",
      "Llama 3",
      "Ragas",
      "DeepEval",
    ],
  },
  {
    name: "Full-Stack & 3D Web",
    color: "#8b5cf6",
    items: [
      "React",
      "Three.js",
      "GSAP",
      "FastAPI",
      "Flask",
      "Tailwind CSS",
      "Playwright",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
  },
  {
    name: "Deep Learning & ML",
    color: "#10b981",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-Learn",
      "XGBoost",
      "LSTM",
      "Time-Series Forecasting",
    ],
  },
];

export const PROJECTS = [
  {
    index: "01",
    title: "VARYNT AI",
    subtitle: "Lead Qualification & Smart Response SaaS",
    description:
      "AI lead scoring and smart-response backend built with Python, Flask, Pydantic, and SQLite for instant inbound qualification.",
    stack: ["Python", "Flask", "Pydantic", "SQLite"],
    accent: "#22d3ee",
    image: "/assets/images/engineering-platform.webp",
    imageAlt: "AI product dashboard representing Varynt AI",
  },
  {
    index: "02",
    title: "JOB APPLICATION AGENT",
    subtitle: "Autonomous Browser Agent",
    description:
      "Local browser automation agent using Playwright, Pydantic v2 validation, and SQLite audit logging to extract and populate complex multi-step forms.",
    stack: ["Python", "Playwright", "Pydantic v2", "SQLite"],
    accent: "#8b5cf6",
    image: "/assets/images/job-agent-preview.svg",
    imageAlt: "Autonomous Playwright browser agent pipeline and validation log",
  },
  {
    index: "03",
    title: "FIRST500DAYS",
    subtitle: "Healthcare Agentic AI Multiturn RAG",
    description:
      "Multi-turn RAG chatbot delivering context-aware maternal and infant care guidance grounded in indexed clinical guidelines with privacy guardrails.",
    stack: ["Python", "Streamlit", "Vector DB", "RAG Guardrails"],
    accent: "#10b981",
    image: "/assets/images/healthcare-chatbot.jpg",
    imageAlt: "Healthcare conversational AI interface for First500Days",
  },
  {
    index: "04",
    title: "LSTM-XGBOOST FUSION",
    subtitle: "Smart Farming Decision-Fusion Engine",
    description:
      "Hybrid LSTM + XGBoost forecasting system with SHAP interpretability and real-time Flask irrigation scheduling — 18% lower error, presented at AGNI-S 2026 (NIT Trichy).",
    stack: ["LSTM", "XGBoost", "SHAP", "Flask", "SQLite"],
    accent: "#22d3ee",
    image: "/assets/images/research-dashboard.01jpg.jpeg",
    imageAlt: "Research visualization for the LSTM-XGBoost Decision Fusion project",
  },
  {
    index: "05",
    title: "FREIGHT LOAD-MATCHING PLATFORM",
    subtitle: "Founder Build · Broker-Free Logistics Marketplace",
    description:
      "India-focused logistics platform connecting shippers directly with truck operators using geolocation nearby-load discovery, bidding, and GPS tracking.",
    stack: ["Python", "REST APIs", "PostgreSQL", "Geolocation"],
    accent: "#8b5cf6",
    image: "/assets/images/freight-preview.svg",
    imageAlt: "Freight load-matching route and bidding architecture preview",
  },
];

export const EDUCATION = [
  {
    degree: "M.Tech in Artificial Intelligence",
    school: "SRM Institute of Science and Technology",
    period: "2023 — 2026",
    note: "Applied AI research, LLM evaluation, and large-scale machine-learning systems.",
    accent: "#22d3ee",
  },
  {
    degree: "B.E. in Mechanical Engineering",
    school: "Sri Krishna College of Technology",
    period: "GRADUATED",
    note: "Engineering fundamentals, analytical thinking, and system design.",
    accent: "#8b5cf6",
  },
];

export const MARQUEE_ITEMS = [
  "RAG ARCHITECTURE",
  "LLM EVALUATION",
  "3D WEB EXPERIENCES",
  "FASTAPI BACKENDS",
  "PYTORCH",
  "GSAP MOTION",
  "LANGCHAIN",
  "DOCKER",
  "MULTIMODAL AI",
  "PLAYWRIGHT AGENTS",
];

export const FOUNDER_SERVICES = [
  "3D Landing Page",
  "AI Chatbot / RAG",
  "Full-Stack MVP",
];
