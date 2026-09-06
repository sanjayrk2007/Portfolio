// STYLE NOTE: Editorial Systems — project content is evidence-first, concise, and repository-grounded.
// Every factual claim below was checked against the referenced GitHub repository.
// Use conservative wording when a result is a fixture, a configured stage, or still in progress.

export type ProjectSection = {
  label: string;
  heading: string;
  body: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  short: string;
  description: string;
  technologies: string[];
  evidence: string;
  github: string;
  visual: "cord" | "sdfl" | "matching" | "concord";
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "cord-net",
    number: "01",
    title: "CoRD-Net",
    category: "AI research engineering",
    short: "Automated knee osteoarthritis grading built as a config-driven research system on the KL 0–4 scale.",
    description: "CoRD-Net (Differential Relational Prototype Network) is a research codebase for automated knee osteoarthritis grading using the OAI dataset. Eight cumulative ablation experiments share a single DRPNet backbone whose stages are activated by configuration flags.",
    technologies: ["Python / PyTorch", "DRPNet + ConvNeXt-tiny", "OAI dataset", "KL 0–4 grading", "Ablation experiments"],
    evidence: "The repository defines eight cumulative experiment configurations (E1–E8) around a shared DRPNet backbone, with evaluation entry points reporting accuracy, quadratic weighted kappa, and MAE. The experiment guide records E1–E2 as complete and later stages as configured and under investigation.",
    github: "https://github.com/sanjayrk2007/CoRD-Net-dev",
    visual: "cord",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Knee osteoarthritis grading is an image understanding problem where a useful system needs more than a single model definition — it needs a training, evaluation, and experiment loop that can be inspected and extended. CoRD-Net is organized around that loop.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "Eight cumulative experiments share one DRPNet model with a single ConvNeXt-tiny backbone. Stages such as auto-localization (STN), dual-intensity preprocessing, compartment branches, soft ROI reweighting, prototype-guided refinement, relational token coupling, and auxiliary prediction heads are switched on by configuration flags instead of being maintained as separate models.",
      },
      {
        label: "Decisions",
        heading: "Research / engineering decisions",
        body: "One backbone with no duplicate weights, config-driven hyperparameters, single-responsibility modules, prototype encapsulation (EMA updates go through the model rather than the trainer), and checkpoint resume that restores optimizer, scheduler, and epoch state. An ablation integrity checker verifies module flags, outputs, gradients, and parameter counts per experiment without a dataset.",
      },
      {
        label: "What broke",
        heading: "What broke",
        body: "The experiment guide records the real friction: E1–E2 are marked complete, with later stages currently configured and under investigation. The useful part is that the failure point is visible and the next experiment can start from a working checkpoint rather than a rewrite.",
      },
      {
        label: "Evidence",
        heading: "Evidence",
        body: "Evaluation tooling reports accuracy, quadratic weighted kappa, and MAE, and prediction produces per-grade probabilities alongside each label. Because the project is still being expanded, this portfolio intentionally emphasizes the system and methodology rather than a fixed final result.",
      },
      {
        label: "Next",
        heading: "Next",
        body: "Close the configured stages, run the full E1–E8 sequence on the OAI data, and report comparative ablation metrics from the shared evaluation entry point.",
      },
    ],
  },
  {
    slug: "sdfl",
    number: "02",
    title: "SDFL",
short: "A privacy-preserving federated learning prototype that makes client updates expire after aggregation.",
    description: "SDFL — Self-Destructing Federated Learning — is a working prototype for colorectal polyp segmentation that introduces temporal privacy: round-specific ephemeral cryptographic context, bounded aggregation windows, AES-GCM encrypted transport, DP-SGD, PHI sanitization, and in-memory key destruction.",
    technologies: ["Federated learning (Flower / Ray)", "DP-SGD (Opacus)", "AES-GCM", "Kvasir-SEG", "ResUNet++"],
    evidence: "The repository documents an eight-stage ablation sequence (E1–E8) with per-stage result files, five temporal security verification tests, and an explicit out-of-scope boundary: active runtime compromise while keys are live is not protected.",
    github: "https://github.com/sanjayrk2007/SDFL",
    visual: "sdfl",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Privacy-preserving federated learning often secures data in transit while leaving stored model updates vulnerable to retrospective analysis after a breach. SDFL explores a narrower, explicit threat model: make individual updates expire and become unrecoverable once aggregation closes.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "The system treats model updates as short-lived, sensitive assets: each round uses a unique AES-GCM key context bound to a coordinator-signed certificate with an expiry timestamp. Servers validate arrival time and reject late or replayed uploads, then zero the keys and purge cached ciphertexts after aggregation. Local training uses DP-SGD, and a PHI gate sanitizes input data before it reaches training.",
      },
      {
        label: "Decisions",
        heading: "Engineering decisions",
        body: "A staged implementation (E1–E8) keeps each mechanism separable: FedAvg baseline, FedProx, DP-SGD, encrypted transport and aggregation, sanitization, temporal enforcement, and a final full-stack simulation on Kvasir-SEG with non-IID hospital-style splits across three clients.",
      },
      {
        label: "What broke",
        heading: "The useful limitation",
        body: "The repository is explicit that the mechanism does not protect against active runtime compromise while keys are live in memory. That boundary is part of the engineering story — knowing exactly what a system does not claim is how the claims become trustworthy.",
      },
      {
        label: "Evidence",
        heading: "Evidence",
        body: "Per-stage result files record utility metrics for each experiment; e7_temporal.py runs five core verification tests covering key zeroing, timestamp rejection windows, and HMAC signatures; and an append-only audit log tracks the temporal timeline.",
      },
      {
        label: "Next",
        heading: "Next",
        body: "Continue hardening the prototype beyond the simulation harness and treat the utility-versus-privacy trade-off in DP-SGD and temporal expiry as the open evaluation question.",
      },
    ],
  },
{
    slug: "ai-image-understanding",
    number: "03",
    title: "AI Image Understanding",
    category: "Applied AI infrastructure",
    short: "A semantic matching engine that pairs editorial content with the right images.",
    description: "An AI-powered backend that matches blog posts with contextually relevant images through vision analysis, embeddings, pgvector search, and an ordered four-rule MismatchGuard that rejects misleading pairings.",
    technologies: ["FastAPI", "PostgreSQL + pgvector", "Gemini (vision + embeddings)", "ARQ / Redis", "Pydantic"],
    evidence: "The repository reports a curated demo fixture with 100% top-1, top-3, and guard-rejection results, explicitly qualified as fixture results rather than production accuracy claims.",
    github: "https://github.com/sanjayrk2007/backend_auth/tree/capstone",
    visual: "matching",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Keyword and filename matching can pair a post about a red fox with an image of a gray wolf because the tags overlap. Editorial relevance needs deeper semantic and visual checks than a shared tag.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "A four-stage pipeline: vision analysis extracts structured metadata from images, captions and posts become normalized vectors, pgvector ranks candidates by similarity, and an ordered MismatchGuard applies confidence, similarity, category, and attribute rules before a suggestion is accepted.",
      },
      {
        label: "Decisions",
        heading: "Engineering decisions",
        body: "Pydantic v2 schemas keep vision output typed, ARQ/Redis handle background work, a cost tracker accounts for token usage, a health endpoint reports database connectivity, and a mock embedding adapter lets the system run fully offline in development.",
      },
      {
        label: "Evidence",
        heading: "Evaluation with context",
        body: "The included evaluation fixture (5 posts, 14 distractors) reports 100% top-1, top-3, and guard-rejection accuracy. The README explicitly separates this deterministic fixture from production claims, and the case study keeps that distinction visible.",
      },
      {
        label: "What changed",
        heading: "What changed",
        body: "Fixture results verify the pipeline logic end to end. The honest next step is measuring performance on the noisy, uncurated distributions the system would actually face — the fixture proves the machinery, not the distribution.",
      },
    ],
  },
  {
    slug: "concord",
    number: "04",
    title: "Concord",
    category: "Full-stack workflow systems",
    short: "Role-based approval routing with threshold escalation and immutable audit trails.",
    description: "Concord is an approval routing and audit platform for expense, purchase, and loan workflows. Requests over $50,000 automatically escalate to two sequential approvals, and every decision writes an append-only audit record.",
    technologies: ["React", "FastAPI", "PostgreSQL", "Docker Compose", "GitHub Actions"],
    evidence: "The repository shows a deployed frontend and API, sequential two-approver escalation above $50,000, a same-approver guard, append-only audit events, a live health endpoint, and 13 CI unit tests.",
    github: "https://github.com/sanjayrk2007/concord-approval-system",
    visual: "concord",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Approvals routed through email and spreadsheets create ambiguity about who approved what, when, and why. Concord makes the workflow and its audit record explicit.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "Role-based routing with automatic threshold escalation: requests over $50,000 require two separate, sequential approvals; requests at or below that need one. Sequence verification stops approver two until approver one has acted, and a same-approver guard prevents one person from covering both steps.",
      },
      {
        label: "Decisions",
        heading: "Engineering decisions",
        body: "A decoupled React frontend and FastAPI backend over PostgreSQL. Audit events are append-only and cannot be updated or deleted through the API; a health endpoint runs a live database query; Docker Compose runs the stack; GitHub Actions runs Ruff linting plus 13 unit tests.",
      },
      {
        label: "What broke",
        heading: "The useful limitation",
        body: "Authentication is deliberately simplified: users are simulated with an X-User-Id header, and an identity switcher bar in the frontend supports demoing the four roles. The README labels this as a testing aid rather than production-grade auth.",
      },
      {
        label: "Evidence",
        heading: "Evidence",
        body: "The frontend, API documentation, and health endpoint are all live and publicly accessible, and the CI pipeline documents the current test state — observable surfaces rather than claims about them.",
      },
    ],
  },
];
export const otherWork = [
  { title: "MorningDrop", tag: "Agentic automation", href: "https://github.com/sanjayrk2007/MorningDrop", note: "LangGraph news curation, deduplication, human review, and scheduled email delivery." },
  { title: "ChurnShield AI", tag: "Applied ML product", href: "https://github.com/sanjayrk2007/customer_churn_prediction", note: "Full-stack churn prediction, early warnings, and explainable intervention workflows." },
  { title: "PackRight", tag: "Product engineering", href: "https://github.com/sanjayrk2007/packright_v1", note: "Weather-aware packing, itinerary generation, currency conversion, and cultural context." },
  { title: "Mobile Price Prediction", tag: "ML fundamentals", href: "https://github.com/sanjayrk2007/mobile-price-prediction", note: "End-to-end resale price modeling with feature engineering and a manual gradient descent implementation." },
];
    category: "Privacy-preserving machine learning",