# Repository research notes

## CoRD-Net-dev

Source: https://github.com/sanjayrk2007/CoRD-Net-dev

The repository describes a research codebase for automated knee osteoarthritis grading on the KL scale 0–4 using the OAI dataset. It contains a unified DRPNet model with cumulative ablation experiments E1–E8 controlled by configuration flags. The codebase includes training, evaluation, prediction, experiment running, verification, typed configuration, dataset loading, augmentation, losses, metrics, trainer, checkpointing, and model modules such as localization, dual intensity, compartment branches, ROI masking, prototype alignment, relational token coupling, and auxiliary prediction heads. The README lists accuracy, quadratic kappa, and MAE as evaluation outputs, but no specific measured values were used in the portfolio content because they were not independently verified here. The repository is on the `dev` branch and is actively evolving; no publication status is mentioned.

For the site, use only the supported framing: an ongoing AI research engineering project focused on image-based knee osteoarthritis grading, with emphasis on model design, ablation structure, training/evaluation tooling, and iterative improvement.

## SDFL

Source: https://github.com/sanjayrk2007/SDFL

Working prototype for Self-Destructing Federated Learning applied to colorectal polyp segmentation. The repository describes temporal privacy for collaborative clinical AI, with round-specific ephemeral cryptographic context, bounded aggregation windows, in-memory key destruction, AES-GCM encrypted transport, DP-SGD, PHI sanitization, and an 8-stage ablation sequence E1–E8. The README includes reported Dice/IoU/privacy/security figures, but the portfolio should present the project as ongoing technical/research work and avoid overclaiming beyond the repository.

## MorningDrop

Source: https://github.com/sanjayrk2007/MorningDrop

Agentic LangGraph pipeline that curates, deduplicates, rewrites, and emails daily news for Gen-Z and young professionals in India. Supported architecture includes RSS parsing, history filtering, LLM selection, fuzzy cross-deduplication, human-in-the-loop approval, sports API injection, narration, formatting, SMTP delivery, SQLite memory, scheduled execution, and dual-engine LLM fallback behavior.

## Customer Churn Prediction / ChurnShield AI

Source: https://github.com/sanjayrk2007/customer_churn_prediction

End-to-end customer churn prediction and intervention system with EDA, feature engineering, model comparison, a React dashboard, FastAPI backend, SQLite persistence, a standardized logistic regression model, early-warning rules, explainable AI narratives, SVG trend analytics, and intervention workflows. A live demo link is listed in the README. The site can safely frame this as a practical AI + software engineering bridge project.

## AI Image Understanding & Content Matching Engine

Source: https://github.com/sanjayrk2007/backend_auth/tree/capstone

The `capstone` branch directory contains an application, docs, tests, scripts, migrations, build log, evidence file, Docker Compose setup, and a capstone PDF. Detailed README content was not available from the directory listing; do not invent architecture or metrics until more source material is inspected.

## Concord Approval System

Source: https://github.com/sanjayrk2007/concord-approval-system

Enterprise approval routing and immutable audit log platform. Supported features include threshold-based escalation above $50,000, sequential approvals, same-approver protection, append-only audit events, FastAPI + PostgreSQL backend, React/Tailwind frontend, Docker Compose, CI checks, live demo, API docs, health endpoint, and AWS/Vercel deployment. The README explicitly lists a simplified X-User-Id identity model as a known limitation.

## PackRight

Source: https://github.com/sanjayrk2007/packright_v1

Travel itinerary and packing application that uses live weather, destination cost information, cultural insights, currency conversion, and generated itineraries. Built with React + Vite and vanilla CSS, with Open-Meteo, ExchangeRate API, and Unsplash integrations. It is a useful breadth project but not a primary proof point for the AI-systems claim.

## Mobile Price Prediction

Source: https://github.com/sanjayrk2007/mobile-price-prediction

Foundational ML project that predicts used smartphone resale prices from brand, RAM, storage, battery, year, and condition. The notebook covers cleaning, EDA, feature engineering, manual gradient descent, scikit-learn linear regression, evaluation, and a prediction function. This demonstrates end-to-end ML fundamentals and interpretability, but should remain in Other Work.

## AI Image Understanding & Content Matching Engine

Source: https://github.com/sanjayrk2007/backend_auth/blob/capstone/README.md

FastAPI + PostgreSQL/pgvector + ARQ/Redis + Gemini backend for semantic blog-post/image matching. The pipeline performs structured Gemini vision analysis, 768-dimensional normalized embeddings, cosine similarity search, a four-rule MismatchGuard safety filter, human review, cost tracking, and evaluation. The README reports a curated demo fixture with 100% top-1, top-3, and guard rejection figures and explicitly says those are not production accuracy claims; the portfolio should preserve that qualification.

## Portfolio selection decision

Primary homepage projects: CoRD-Net, SDFL, AI Image Understanding & Content Matching Engine, and Concord. Secondary work: MorningDrop, ChurnShield AI, PackRight, and Mobile Price Prediction. Homepage evidence should use only repository-supported facts and avoid fabricated statistics.

## Refinement verification

The GitHub profile for RK Sanjay Aanand publicly links to LinkedIn at https://www.linkedin.com/in/sanjay-rk-979613241/. No public resume or LeetCode URL was found in the profile extract, so the footer should not invent either URL. FlyRank's public verification entry point is https://internship.flyrank.ai/verify; an individual credential ID was not available, so the badge can link to the verifier without asserting an unverified credential ID.

The refinement brief requires replacing all generated-image dependencies with deterministic diagrams, preserving the editorial visual system, keeping the four featured projects and compact Other Work list, improving case-study structure, responsive behavior, dark mode, accessibility, SEO metadata, and footer links, while not adding a timeline or redesigning the site.
