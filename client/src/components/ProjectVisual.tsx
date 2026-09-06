// STYLE NOTE: Editorial Systems — deterministic technical artifacts with thin structure, one blue validation point, and concise annotations.
import { ArrowUpRight } from "lucide-react";

type ProjectVisualProps = { kind: "cord" | "sdfl" | "matching" | "concord"; compact?: boolean };

const copy = {
  cord: { label: "image grading / evaluation loop", note: "OAI image → preprocessing → DRPNet → KL grade → metrics" },
  sdfl: { label: "federated / privacy boundary", note: "client update is bounded by the round window" },
  matching: { label: "vision / vector search / guard", note: "structured vision metadata + embedding similarity" },
  concord: { label: "request / review / audit", note: "threshold escalation + append-only event trail" },
};

export function ProjectVisual({ kind, compact = false }: ProjectVisualProps) {
  const meta = copy[kind];
  return <div className={`project-visual visual-${kind} ${compact ? "is-compact" : ""}`} aria-label={meta.note}>
    <div className="visual-topline"><span><i className="evidence-tick" />{meta.label}</span><ArrowUpRight size={15} strokeWidth={1.5} /></div>
    {kind === "cord" && <div className="diagram cord-diagram"><div className="flow-node flow-input"><small>input</small><b>X-ray</b></div><span className="flow-arrow">→</span><div className="flow-node"><small>transform</small><b>features</b></div><span className="flow-arrow">→</span><div className="flow-node active"><small>shared path</small><b>DRPNet</b></div><span className="flow-arrow">→</span><div className="flow-node"><small>output</small><b>KL 0–4</b></div><div className="diagram-footer"><span>augmentation / train / evaluate</span><strong>ablation signal</strong></div></div>}
    {kind === "sdfl" && <div className="diagram sdfl-diagram"><div className="client-stack"><span>client A</span><span>client B</span><span>client C</span></div><span className="flow-arrow">→</span><div className="flow-node"><small>local work</small><b>train + protect</b></div><span className="flow-arrow">→</span><div className="flow-node active"><small>server</small><b>aggregate</b></div><span className="flow-arrow">→</span><div className="flow-node"><small>result</small><b>global model</b></div><div className="boundary-line" /><small className="diagram-note sdfl-note">round window / late update rejected</small></div>}
    {kind === "matching" && <div className="diagram matching-diagram"><div className="match-card image-card"><span className="mini-art" /><small>image bytes</small></div><div className="connector" /><div className="match-card"><span className="vector-bars" /><small>vision metadata</small></div><div className="connector" /><div className="match-card"><span className="vector-bars short" /><small>embedding</small></div><div className="connector" /><div className="match-card guard-card"><span className="guard-dot" /><small>MismatchGuard</small><em className="diagram-note match-note">accept / reject</em></div></div>}
    {kind === "concord" && <div className="diagram concord-diagram"><div className="approval-step"><span>request</span><b>01</b></div><div className="approval-arrow" /><div className="approval-step active"><span>review</span><b>02</b><em className="diagram-note concord-note">threshold rule</em></div><div className="approval-arrow" /><div className="approval-step"><span>audit</span><b>03</b></div><div className="diagram-footer"><span>sequential approval</span><strong>append-only record</strong></div></div>}
  </div>;
}
