// STYLE NOTE: Editorial Systems — deterministic technical artifacts with clean architecture diagrams, vector data flows, and precise annotations.
import { ArrowRight, ArrowUpRight, CheckCircle2, Database, Eye, FileText, GitBranch, KeyRound, Lock, Shield, ShieldAlert, Sliders, Sparkles, UserCheck, Users } from "lucide-react";

type ProjectVisualProps = {
  kind: "cord" | "sdfl" | "matching" | "concord";
  compact?: boolean;
};

const copy = {
  cord: {
    label: "SHARED BACKBONE / CONFIG-DRIVEN ABLATION",
    note: "X-ray → STN & Preprocessing → Shared DRPNet Backbone → KL 0–4 Grade → Evaluation Loop",
    subtitle: "8 cumulative ablation stages (E1–E8) share a single ConvNeXt-tiny backbone",
  },
  sdfl: {
    label: "TEMPORAL PRIVACY / FEDERATED AGGREGATION",
    note: "Hospital Clients → DP-SGD & PHI Gate → Ephemeral Round Key → Aggregation & Key Zeroing → Global Model",
    subtitle: "Round-specific AES-GCM certificates with strict expiry and in-memory key destruction",
  },
  matching: {
    label: "MULTIMODAL VISION / VECTOR SEARCH / SAFETY GUARD",
    note: "Image Bytes → Gemini Vision Metadata → 768-dim Embedding → pgvector Cosine Search → 4-Rule MismatchGuard",
    subtitle: "Deterministic safety guard rules filter out semantic false positives before storage",
  },
  concord: {
    label: "THRESHOLD ESCALATION / IMMUTABLE AUDIT TRAIL",
    note: "Financial Request → >$50K Threshold Check → Sequential Tier 1 & Tier 2 Approval → Append-Only Log",
    subtitle: "Role-based authorization with same-approver prevention and tamper-proof event records",
  },
};

export function ProjectVisual({ kind, compact = false }: ProjectVisualProps) {
  const meta = copy[kind];

  return (
    <div
      className={`project-visual visual-${kind} ${compact ? "is-compact" : ""}`}
      role="region"
      aria-label={meta.note}
    >
      <div className="visual-topline">
        <span>
          <i className="evidence-tick" aria-hidden="true" />
          {meta.label}
        </span>
        <ArrowUpRight size={14} className="visual-arrow" aria-hidden="true" />
      </div>

      {kind === "cord" && (
        <div className="diagram cord-diagram" aria-label="CoRD-Net Architecture Diagram">
          <div className="diagram-flow">
            {/* Input Node */}
            <div className="diag-node diag-input">
              <div className="diag-badge"><FileText size={12} /> INPUT</div>
              <b>Knee X-ray</b>
              <small>OAI Dataset</small>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Transform Node */}
            <div className="diag-node">
              <div className="diag-badge"><Sliders size={12} /> STAGE 1–2</div>
              <b>Auto-STN & Prep</b>
              <small>Dual intensity</small>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Core DRPNet Backbone Node */}
            <div className="diag-node diag-core active">
              <div className="diag-badge-accent"><Sparkles size={12} /> CORE BACKBONE</div>
              <b>DRPNet Backbone</b>
              <small>ConvNeXt-tiny / E1–E8</small>
              <div className="diag-sub-features">
                <span>Prototype alignment</span>
                <span>Relational tokens</span>
              </div>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Output Node */}
            <div className="diag-node diag-output">
              <div className="diag-badge"><CheckCircle2 size={12} /> OUTPUT</div>
              <b>KL Grade 0–4</b>
              <small>Probability dist.</small>
            </div>
          </div>

          <div className="diagram-footer">
            <div className="footer-left">
              <span className="footer-tag">EVALUATION METRICS</span>
              <span>Accuracy · Quadratic Weighted Kappa · MAE</span>
            </div>
            <div className="footer-right">
              <strong>Config-driven ablation integrity</strong>
            </div>
          </div>
        </div>
      )}

      {kind === "sdfl" && (
        <div className="diagram sdfl-diagram" aria-label="SDFL Federated Learning Diagram">
          <div className="diagram-flow">
            {/* Client Nodes Stack */}
            <div className="diag-node client-node-group">
              <div className="diag-badge"><Users size={12} /> HOSPITAL CLIENTS</div>
              <div className="client-mini-cards">
                <span className="client-pill">Hospital A</span>
                <span className="client-pill">Hospital B</span>
                <span className="client-pill">Hospital C</span>
              </div>
              <small>Local DP-SGD + PHI Gate</small>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Encrypted Transport Node */}
            <div className="diag-node diag-security">
              <div className="diag-badge"><KeyRound size={12} /> EPHEMERAL KEYS</div>
              <b>AES-GCM Window</b>
              <small>Timestamp bounded</small>
              <span className="expiry-tag">Late updates rejected</span>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Server Aggregation & Destruction Node */}
            <div className="diag-node diag-core active">
              <div className="diag-badge-accent"><Lock size={12} /> AGGREGATOR</div>
              <b>Secure Aggregation</b>
              <small>In-memory key zeroing</small>
              <div className="diag-sub-features">
                <span>Ciphertext purge</span>
                <span>Audit trail logged</span>
              </div>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Global Model Output Node */}
            <div className="diag-node diag-output">
              <div className="diag-badge"><CheckCircle2 size={12} /> GLOBAL STATE</div>
              <b>ResUNet++</b>
              <small>Polyp segmentation</small>
            </div>
          </div>

          <div className="diagram-footer">
            <div className="footer-left">
              <span className="footer-tag">SECURITY VERIFICATION</span>
              <span>5 core tests: key destruction, replay rejection, HMAC signatures</span>
            </div>
            <div className="footer-right">
              <strong>Explicit threat boundary</strong>
            </div>
          </div>
        </div>
      )}

      {kind === "matching" && (
        <div className="diagram matching-diagram" aria-label="AI Image Understanding Diagram">
          <div className="diagram-flow">
            {/* Raw Input Node */}
            <div className="diag-node">
              <div className="diag-badge"><Eye size={12} /> VISION INGEST</div>
              <b>Editorial Image</b>
              <small>Raw bytes & context</small>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Vision Metadata & Embedding Node */}
            <div className="diag-node">
              <div className="diag-badge"><Sparkles size={12} /> GEMINI VISION</div>
              <b>Vector Indexing</b>
              <small>768-dim normalized</small>
              <div className="vector-meter" aria-hidden="true">
                <span /><span /><span /><span /><span />
              </div>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* pgvector Search */}
            <div className="diag-node">
              <div className="diag-badge"><Database size={12} /> PGVECTOR</div>
              <b>Cosine Rank</b>
              <small>Fast candidate search</small>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* MismatchGuard Node */}
            <div className="diag-node diag-core active">
              <div className="diag-badge-accent"><ShieldAlert size={12} /> SAFETY FILTER</div>
              <b>MismatchGuard</b>
              <small>4 deterministic rules</small>
              <div className="diag-sub-features">
                <span>Confidence & sim. check</span>
                <span>Category & attribute rules</span>
              </div>
            </div>
          </div>

          <div className="diagram-footer">
            <div className="footer-left">
              <span className="footer-tag">EVALUATION CONTEXT</span>
              <span>Deterministic test fixture verified · Explicitly separate from production claims</span>
            </div>
            <div className="footer-right">
              <strong>Zero false acceptances</strong>
            </div>
          </div>
        </div>
      )}

      {kind === "concord" && (
        <div className="diagram concord-diagram" aria-label="Concord Approval Workflow Diagram">
          <div className="diagram-flow">
            {/* Request Node */}
            <div className="diag-node">
              <div className="diag-badge"><FileText size={12} /> STEP 01</div>
              <b>Request Ingest</b>
              <small>Expense / Purchase / Loan</small>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Threshold Escalation Node */}
            <div className="diag-node diag-core active">
              <div className="diag-badge-accent"><Sliders size={12} /> RULE ENGINE</div>
              <b>$50,000 Threshold</b>
              <small>Automatic escalation</small>
              <div className="diag-sub-features">
                <span>≤ $50K: 1 approval</span>
                <span>&gt; $50K: 2 sequential</span>
              </div>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Sequential Review Node */}
            <div className="diag-node">
              <div className="diag-badge"><UserCheck size={12} /> STEP 02</div>
              <b>Dual Approvers</b>
              <small>Same-approver guard</small>
              <span className="expiry-tag">Sequence strictly locked</span>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <span className="diag-line" />
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Audit Log Node */}
            <div className="diag-node diag-output">
              <div className="diag-badge"><Shield size={12} /> STEP 03</div>
              <b>Audit Trail</b>
              <small>PostgreSQL append-only</small>
            </div>
          </div>

          <div className="diagram-footer">
            <div className="footer-left">
              <span className="footer-tag">OPERATIONAL HEALTH</span>
              <span>Live /health endpoint · Docker Compose · 13 automated CI unit tests</span>
            </div>
            <div className="footer-right">
              <strong>Immutable event ledger</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
