import { Fragment } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, KeyRound, Lock, Users } from "lucide-react";
import type { Project } from "@/lib/projects";

type ProjectVisualProps = {
  kind: Project["visual"];
  compact?: boolean;
};

const workflowDiagrams = {
  airrecover: {
    label: "AIRLINE RECOVERY / OPTIMIZATION",
    steps: [
      { title: "Disruption", detail: "Confirm a delay scenario" },
      { title: "Risk scoring", detail: "Estimate disruption risk" },
      { title: "MILP solver", detail: "Choose aircraft assignments" },
      { title: "Validate plan", detail: "Check constraints and cost" },
    ],
    note: "Demo schedule with 16 synthetic flights and four aircraft",
  },
  cancelfill: {
    label: "WAITLIST / TRANSACTIONAL BOOKING",
    steps: [
      { title: "Cancellation", detail: "Release appointment" },
      { title: "Waitlist", detail: "Select next customer" },
      { title: "Timed offer", detail: "Hold the slot" },
      { title: "Confirm or advance", detail: "Book or offer again" },
    ],
    note: "PostgreSQL row locks protect allocation under concurrency",
  },
  morningdrop: {
    label: "NEWS CURATION / SCHEDULED DELIVERY",
    steps: [
      { title: "RSS feeds", detail: "Collect recent stories" },
      { title: "Curation", detail: "Select and deduplicate" },
      { title: "Narration", detail: "Write category briefings" },
      { title: "HTML email", detail: "Format and deliver" },
    ],
    note: "Optional editorial review between curation and narration",
  },
};

export function ProjectVisual({ kind, compact = false }: ProjectVisualProps) {
  const workflow = kind === "sdfl" ? null : workflowDiagrams[kind];
  const label = workflow?.label ?? "TEMPORAL PRIVACY / FEDERATED AGGREGATION";

  return (
    <div
      className={`project-visual visual-${kind} ${compact ? "is-compact" : ""}`}
      role="region"
      aria-label={label}
    >
      <div className="visual-topline">
        <span>
          <i className="evidence-tick" aria-hidden="true" />
          {label}
        </span>
        <ArrowUpRight size={14} className="visual-arrow" aria-hidden="true" />
      </div>

      {workflow ? (
        <div className="diagram">
          <div className="diagram-flow">
            {workflow.steps.map((step, index) => (
              <Fragment key={step.title}>
                {index > 0 && (
                  <div className="diag-connector" aria-hidden="true">
                    <ArrowRight size={13} className="diag-arrow-icon" />
                  </div>
                )}
                <div className={`diag-node ${index === 2 ? "diag-core" : ""}`}>
                  <b>{step.title}</b>
                  <small>{step.detail}</small>
                </div>
              </Fragment>
            ))}
          </div>
          <div className="diagram-footer">
            <div className="footer-left">{workflow.note}</div>
          </div>
        </div>
      ) : (
        <div className="diagram sdfl-diagram" aria-label="SDFL Federated Learning Diagram">
          <div className="diagram-flow">
            {/* Client Nodes Stack */}
            <div className="diag-node client-node-group">
              <div className="diag-badge"><Users size={12} /> CLIENT NODES</div>
              <div className="client-mini-cards">
                <span className="client-pill">Hospital A</span>
                <span className="client-pill">Hospital B</span>
                <span className="client-pill">Hospital C</span>
              </div>
              <small>Local DP-SGD + PHI Gate</small>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Encrypted Transport Node (Orange Signal on Expiry) */}
            <div className="diag-node diag-security">
              <div className="diag-badge-orange"><KeyRound size={12} /> TIME WINDOW</div>
              <b>AES-GCM Keys</b>
              <small>Timestamp bounded</small>
              <span className="expiry-tag">Late updates rejected</span>
            </div>

            <div className="diag-connector" aria-hidden="true">
              <ArrowRight size={13} className="diag-arrow-icon" />
            </div>

            {/* Server Aggregation Node (Cobalt Accent) */}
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
    </div>
  );
}
