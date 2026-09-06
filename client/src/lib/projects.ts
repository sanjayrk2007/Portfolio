// STYLE NOTE: Editorial Systems — project content is evidence-first, concise, and repository-grounded.
// Every factual claim below was checked against the referenced GitHub repositories.
// Conservative wording: fixtures, ablation stages, and ongoing investigations are explicitly labeled.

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
    description: "CoRD-Net (Differential Relational Prototype Network) is an ongoing research codebase for automated knee osteoarthritis grading using the OAI dataset. Eight cumulative ablation experiments share a single DRPNet backbone whose stages are activated by configuration flags.",
    technologies: ["Python / PyTorch", "DRPNet + ConvNeXt-tiny", "OAI dataset", "KL 0–4 grading", "Ablation experiments"],
    evidence: "The repository defines eight cumulative experiment configurations (E1–E8) around a shared DRPNet backbone, with evaluation entry points reporting accuracy, quadratic weighted kappa, and MAE. The experiment guide records E1–E2 as complete and later stages as configured and under active investigation.",
    github: "https://github.com/sanjayrk2007/CoRD-Net-dev",
    visual: "cord",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Knee osteoarthritis grading requires more than an isolated model definition — it needs an inspectable training, evaluation, and experiment loop that tracks architectural components and their exact contribution to grading performance on the Kellgren-Lawrence (KL 0–4) scale.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "Eight cumulative experiments (E1–E8) share one DRPNet model with a single ConvNeXt-tiny backbone. Stages such as auto-localization (STN), dual-intensity preprocessing, compartment branches, soft ROI reweighting, prototype-guided refinement, relational token coupling, and auxiliary prediction heads are toggled via typed configuration flags rather than maintained as separate diverging forks.",
      },
      {
        label: "Decisions",
        heading: "Research & engineering decisions",
        body: "A single backbone architecture avoids duplicate weights. Config-driven hyperparameters isolate changes per experiment. Prototype encapsulation ensures exponential moving average (EMA) updates pass through the model abstraction rather than trainer clutter. A standalone ablation integrity checker verifies module flags, tensor outputs, gradients, and parameter counts without requiring dataset loading.",
      },
      {
        label: "What broke",
        heading: "What broke / active friction",
        body: "The experiment guide documents real friction: E1–E2 (baseline backbone and localization) are marked complete, while subsequent stages are configured and under active investigation. Checkpointing saves optimizer, scheduler, and epoch state so that later runs resume directly from verified weights rather than starting over.",
      },
      {
        label: "Evidence",
        heading: "Evidence & evaluation tooling",
        body: "The evaluation pipeline computes accuracy, quadratic weighted kappa, and mean absolute error (MAE), and prediction emits per-grade calibrated confidence distributions. Because this is an ongoing research system, the portfolio highlights the verifiable experiment architecture and validation tooling rather than claiming finalized benchmarks.",
      },
      {
        label: "What changed",
        heading: "What changed & next steps",
        body: "Iterating on the ablation framework made modularity the core asset: each new mechanism can be tested in isolation. Next steps are executing the full E1–E8 sequence across the OAI dataset partitions and extracting comparative ablation metrics directly through the unified evaluation suite.",
      },
    ],
  },
  {
    slug: "sdfl",
    number: "02",
    title: "SDFL",
    category: "Privacy-preserving machine learning",
    short: "A privacy-preserving federated learning prototype that makes client updates expire after aggregation.",
    description: "SDFL (Self-Destructing Federated Learning) is a working research prototype for colorectal polyp segmentation that introduces temporal privacy: round-specific ephemeral cryptographic context, bounded aggregation windows, AES-GCM encrypted transport, DP-SGD, PHI sanitization, and in-memory key destruction.",
    technologies: ["Federated learning (Flower / Ray)", "DP-SGD (Opacus)", "AES-GCM", "Kvasir-SEG", "ResUNet++"],
    evidence: "The repository documents an eight-stage ablation sequence (E1–E8) with per-stage result files, five temporal security verification tests (key zeroing, timestamp rejection windows, HMAC signatures), and an explicit threat boundary: active runtime compromise while keys are live in memory is out of scope.",
    github: "https://github.com/sanjayrk2007/SDFL",
    visual: "sdfl",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Federated learning protects raw data in transit, but stored model updates often remain vulnerable to retrospective reconstruction or gradient inversion attacks if server logs are breached later. SDFL addresses an explicit threat model: ensure client updates expire cryptographically and become permanently unrecoverable once round aggregation completes.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "Model updates are treated as short-lived sensitive tokens. Each federated round uses an ephemeral AES-GCM key context tied to a coordinator-signed certificate with an expiration timestamp. The aggregator enforces strict arrival windows, rejects replayed or delayed uploads, zeroes keys in memory immediately following aggregation, and purges ciphertexts. Client training incorporates DP-SGD via Opacus and an automated PHI sanitization gate.",
      },
      {
        label: "Decisions",
        heading: "Engineering decisions",
        body: "An eight-stage ablation progression (E1–E8) isolates each layer: FedAvg baseline, FedProx heterogeneous convergence, DP-SGD noise addition, encrypted transport, PHI sanitization, temporal enforcement, and full simulation on Kvasir-SEG with non-IID medical data splits across three client partitions.",
      },
      {
        label: "What broke",
        heading: "The useful limitation",
        body: "The repository explicitly states its threat boundary: the system protects against retrospective storage breaches and late replays, but does not protect against active runtime compromise while keys are live in memory. Documenting precise security boundaries is what makes engineering claims reliable.",
      },
      {
        label: "Evidence",
        heading: "Evidence & verification",
        body: "Utility metrics are captured per ablation stage. Verification scripts in e7_temporal.py execute five automated security tests validating cryptographic key zeroing, timestamp window rejection, and HMAC signature integrity. An append-only audit log records the temporal lifecycle of every round.",
      },
      {
        label: "What changed",
        heading: "What changed & next steps",
        body: "Validating the simulation demonstrated that ephemeral cryptographic bounds can be integrated into federated workflows without destabilizing convergence. Next work focuses on evaluating the utility-vs-privacy trade-off curve across varying DP-SGD epsilon budgets under real-world network latency.",
      },
    ],
  },
  {
    slug: "ai-image-understanding",
    number: "03",
    title: "AI Image Understanding",
    category: "Applied AI infrastructure",
    short: "A semantic matching engine that pairs editorial content with contextually relevant images.",
    description: "An AI-powered backend that matches blog posts with contextually relevant images through multimodal vision analysis, normalized embeddings, pgvector cosine search, and an ordered four-rule MismatchGuard that rejects misleading pairings.",
    technologies: ["FastAPI", "PostgreSQL + pgvector", "Gemini (vision + embeddings)", "ARQ / Redis", "Pydantic"],
    evidence: "The repository reports a curated demo fixture with 100% top-1, top-3, and guard-rejection results, explicitly qualified in repository documentation as fixture verification results rather than production accuracy claims.",
    github: "https://github.com/sanjayrk2007/backend_auth/tree/capstone",
    visual: "matching",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Traditional tag and keyword matching fails on semantic nuance — for example, pairing an article about red foxes with a photo of a gray wolf because both share 'wildlife' tags. Editorial systems need visual understanding, vector similarity, and explicit safety filters before images are accepted.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "A structured four-phase pipeline: Gemini vision extracts structured metadata (entities, tone, subjects), captions and articles are converted into 768-dimensional normalized vectors, pgvector performs fast cosine similarity indexing, and an ordered four-rule MismatchGuard validates confidence, minimum similarity, category alignment, and conflicting attributes.",
      },
      {
        label: "Decisions",
        heading: "Engineering decisions",
        body: "Pydantic v2 schemas enforce strict typing on vision outputs. ARQ and Redis handle background vector ingestion. A dedicated cost tracker monitors API token usage. A health endpoint performs live database checks, and a deterministic mock embedding adapter enables full offline testing and CI validation.",
      },
      {
        label: "What broke",
        heading: "What broke & edge cases",
        body: "Initial testing showed pure vector similarity occasionally passed high-similarity scores for superficially related but factually conflicting images. Introducing the four-rule MismatchGuard filter before database commit resolved the false-positive acceptance issue.",
      },
      {
        label: "Evidence",
        heading: "Evidence & fixture evaluation",
        body: "The repository includes an evaluation fixture (5 posts, 14 distractors) reporting 100% top-1, top-3, and guard-rejection accuracy. The project documentation clearly distinguishes these deterministic fixture checks from real-world open-domain distribution claims.",
      },
      {
        label: "What changed",
        heading: "What changed & next steps",
        body: "The test suite proved that deterministic rule-based guards provide an essential safety layer over probabilistic embeddings. Next work involves evaluating retrieval quality on uncurated, large-scale web image datasets with high noise levels.",
      },
    ],
  },
  {
    slug: "concord",
    number: "04",
    title: "Concord",
    category: "Full-stack workflow systems",
    short: "Role-based approval routing with automatic threshold escalation and immutable audit trails.",
    description: "Concord is an enterprise approval routing and immutable audit log platform for financial workflows. Requests over $50,000 automatically escalate to two sequential approvals, and every state change writes an append-only audit record.",
    technologies: ["React", "FastAPI", "PostgreSQL", "Docker Compose", "GitHub Actions"],
    evidence: "The repository shows a deployed frontend and API, automated two-approver escalation above $50,000, same-approver protection, append-only audit events, a live database health endpoint, and 13 passing CI unit tests.",
    github: "https://github.com/sanjayrk2007/concord-approval-system",
    visual: "concord",
    sections: [
      {
        label: "Problem",
        heading: "The problem",
        body: "Financial approvals handled over ad-hoc communication channels lead to compliance gaps, unauthorized approvals, and un-auditable decision histories. Concord formalizes routing rules, threshold escalation, and non-repudiation.",
      },
      {
        label: "Approach",
        heading: "Approach",
        body: "Role-based workflow routing with deterministic threshold rules: requests under $50,000 require single-level manager approval; requests above $50,000 automatically escalate to two sequential tiers. Sequence enforcement prevents Tier 2 approval until Tier 1 completes, and a same-approver guard prevents the same person from authorizing both stages.",
      },
      {
        label: "Decisions",
        heading: "Engineering decisions",
        body: "Decoupled React frontend and FastAPI backend over PostgreSQL. Audit events are strictly append-only with no update or delete routes exposed. A live `/health` endpoint executes active database connectivity queries. The system runs via Docker Compose and runs Ruff linting plus 13 automated unit tests in GitHub Actions CI.",
      },
      {
        label: "What broke",
        heading: "The useful limitation",
        body: "Authentication is intentionally simplified: user roles are simulated using an `X-User-Id` header, and an identity switcher bar in the frontend enables seamless demoing across roles. The repository explicitly notes this as a demo and testing aid rather than a production SSO implementation.",
      },
      {
        label: "Evidence",
        heading: "Evidence & operational status",
        body: "The frontend, OpenAPI interactive documentation, and `/health` endpoint are live and testable. The GitHub Actions CI pipeline continuously validates test suites and linting on every commit.",
      },
      {
        label: "What changed",
        heading: "What changed & next steps",
        body: "Separating workflow state logic from UI state made edge cases (e.g. concurrent approval attempts, double approvals) straightforward to test and enforce. Future improvements include integrating standard OIDC/OAuth2 authentication and configurable multi-condition escalation rules.",
      },
    ],
  },
];

export const otherWork = [
  {
    title: "MorningDrop",
    tag: "Agentic automation",
    href: "https://github.com/sanjayrk2007/MorningDrop",
    note: "LangGraph pipeline for news curation, fuzzy cross-deduplication, human-in-the-loop review, and scheduled delivery.",
  },
  {
    title: "ChurnShield AI",
    tag: "Applied ML product",
    href: "https://github.com/sanjayrk2007/customer_churn_prediction",
    note: "End-to-end churn prediction with feature engineering, model comparison, FastAPI backend, and explainable intervention workflows.",
  },
  {
    title: "PackRight",
    tag: "Product engineering",
    href: "https://github.com/sanjayrk2007/packright_v1",
    note: "Weather-aware packing and itinerary application integrating live weather, currency conversion, and destination insights.",
  },
  {
    title: "Mobile Price Prediction",
    tag: "ML fundamentals",
    href: "https://github.com/sanjayrk2007/mobile-price-prediction",
    note: "Resale price regression with exploratory analysis, feature engineering, and a manual gradient descent implementation alongside scikit-learn.",
  },
];