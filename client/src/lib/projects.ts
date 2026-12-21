// STYLE NOTE: Editorial Systems — project content is evidence-first, concise, and repository-grounded.
// Implementation details are grounded in the referenced repositories.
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
  visual: "airrecover" | "sdfl" | "cancelfill" | "morningdrop";
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "airrecover-ai",
    number: "01",
    title: "AirRecover-AI",
    category: "Applied ML & optimization",
    short: "An airline disruption recovery simulator that turns departure delays into validated aircraft recovery plans.",
    description: "AirRecover-AI combines disruption risk scoring with mixed-integer optimization. An operations dashboard lets users configure a delay, compare recovery outcomes, and inspect aircraft assignments, cancellations, and costs.",
    technologies: ["Python", "PuLP / CBC", "Mixed-integer optimization", "Qwen / Ollama", "JavaScript"],
    evidence: "The local demo models 16 synthetic flights and four aircraft. The backend checks constraints and independently recomputes the objective before returning a successful plan.",
    github: "https://github.com/sanjayrk2007/AirRecover-AI",
    visual: "airrecover",
    sections: [
      {
        label: "Problem",
        heading: "Recovering from a disruption",
        body: "A departure delay can ripple through the aircraft schedule. The recovery workflow weighs the costs of delays and cancellations while respecting operational constraints.",
      },
      {
        label: "Approach",
        heading: "From scenario to recovery plan",
        body: "Disruption models estimate risk. The mixed-integer solver uses scenario inputs to choose aircraft assignments and cancellations. The console shows the resulting schedule and cost breakdown.",
      },
      {
        label: "Decisions",
        heading: "Scenario confirmation and plan validation",
        body: "An optional local Qwen assistant drafts scenarios for user confirmation and explains computed results. An independent validation step checks the plan and recomputes its objective.",
      },
      {
        label: "Evidence",
        heading: "Reproducible synthetic demo",
        body: "The repository documents how to run the dashboard and solver locally against a one-day synthetic schedule of 16 flights and four aircraft.",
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
    slug: "cancelfill",
    number: "03",
    title: "CancelFill",
    category: "Full-stack software engineering",
    short: "An appointment waitlist that automatically reoffers cancelled slots through time-limited holds.",
    description: "CancelFill gives businesses and customers separate portals for appointments and waitlists. When a booking is cancelled, the system offers the freed slot to the next eligible customer and advances the queue when an offer expires or is declined.",
    technologies: ["FastAPI", "PostgreSQL", "React", "SQLAlchemy", "Pytest"],
    evidence: "PostgreSQL concurrency tests cover simultaneous bookings, duplicate cancellations, and offer acceptance racing with expiry.",
    github: "https://github.com/sanjayrk2007/CancelFill",
    visual: "cancelfill",
    sections: [
      {
        label: "Problem",
        heading: "Filling cancelled appointments",
        body: "A freed appointment can go unused while staff contact customers. Any automated replacement also has to handle concurrent requests for the same availability.",
      },
      {
        label: "Approach",
        heading: "Waitlist offers and expiry",
        body: "Cancellation triggers an offer to the earliest eligible waitlist entry. A customer can confirm the offer before expiry. A declined or expired offer advances the queue.",
      },
      {
        label: "Decisions",
        heading: "Protecting booking state",
        body: "The allocation service uses explicit state transitions, transactional PostgreSQL row locks, and database constraints. A background job handles offer expiry.",
      },
      {
        label: "Evidence",
        heading: "Testing contested bookings",
        body: "The repository includes PostgreSQL tests for simultaneous bookings and cancellations, acceptance racing with expiry, and attempts to book a slot already held for a waitlisted customer.",
      },
    ],
  },
  {
    slug: "morningdrop",
    number: "04",
    title: "MorningDrop",
    category: "AI workflow automation",
    short: "A daily AI newsletter that curates RSS stories and turns them into category-specific email briefings.",
    description: "MorningDrop uses LangGraph to collect, curate, and deduplicate stories, then generate and format an HTML briefing. It supports both a manual draft review and scheduled email delivery.",
    technologies: ["Python", "LangGraph", "DeepEval", "SQLite", "GitHub Actions"],
    evidence: "Ran daily for several months before delivery was paused due to API limits. The repository includes a DeepEval test for summary faithfulness and tone.",
    github: "https://github.com/sanjayrk2007/MorningDrop",
    visual: "morningdrop",
    sections: [
      {
        label: "Problem",
        heading: "Making daily news easier to scan",
        body: "Overlapping feeds can repeat the same story across categories. The briefing curates a smaller reading list and links readers back to the underlying reporting.",
      },
      {
        label: "Approach",
        heading: "From RSS to a daily email",
        body: "LangGraph stages ingest feeds, filter previously sent URLs, select stories, deduplicate similar titles, and generate category-specific summaries for an HTML email.",
      },
      {
        label: "Decisions",
        heading: "Editorial review and scheduled delivery",
        body: "The CLI can save a draft for human review before generating and delivering the newsletter. A separate scheduled workflow supports automated delivery.",
      },
      {
        label: "Evidence",
        heading: "Delivery history and evaluation",
        body: "The newsletter ran daily for several months before it was paused due to API limits. A DeepEval case checks faithfulness and editorial tone on a mocked tech story.",
      },
    ],
  },
];

export const otherWork = [
  {
    title: "Concord",
    tag: "Full-stack workflow systems",
    href: "https://github.com/sanjayrk2007/concord-approval-system",
    note: "Role-based approval routing with threshold escalation and an append-only audit log.",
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