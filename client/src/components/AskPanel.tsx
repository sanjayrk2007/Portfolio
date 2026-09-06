import { ArrowUpRight, Bot, Send, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { projects } from "@/lib/projects";

const QUICK_QUESTIONS = [
  "What do you actually do?",
  "What is SDFL?",
  "What evidence backs the work?",
];

type Status = "idle" | "loading" | "done" | "offline" | "error";

/**
 * Ask My Portfolio.
 * Architecture: browser → POST /api/ask (same-origin server route) → Gemini API.
 * The Gemini key lives only in server-side environment variables — never in frontend code.
 * If the server route is unconfigured, times out, or errors, this panel degrades to a
 * deterministic explorer instead of breaking the page.
 */
export function AskPanel() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => () => controllerRef.current?.abort(), []);

  async function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    setMessage(trimmed);
    setAnswer(null);
    setStatus("loading");

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed.slice(0, 800) }),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      const data = (await res.json().catch(() => null)) as { ok?: boolean; answer?: string } | null;

      if (res.ok && data?.ok && typeof data.answer === "string") {
        setAnswer(data.answer);
        setStatus("done");
      } else if (res.status === 501) {
        setStatus("offline");
      } else {
        setStatus("error");
      }
    } catch {
      if (!controller.signal.aborted) {
        window.clearTimeout(timeout);
      }
      setStatus(prev => (prev === "loading" ? "error" : prev));
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    void ask(message);
  }

  return (
    <>
      <button
        type="button"
        className="ask-trigger"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls="ask-panel"
      >
        <Bot size={14} />
        Ask my portfolio
        <ArrowUpRight size={12} />
      </button>

      {open ? (
        <section className="ask-panel" id="ask-panel" aria-label="Ask my portfolio, grounded in this site's content">
          <header className="ask-panel-head">
            <div>
              <p className="eyebrow">ASK / GROUNDED IN THIS SITE</p>
              <h3>Ask my portfolio</h3>
            </div>
            <button type="button" className="ask-close" onClick={() => setOpen(false)} aria-label="Close">
              <X size={15} />
            </button>
          </header>

          <div className="ask-body">
            {answer !== null ? (
              <div className="ask-answer">
                <p>{answer}</p>
              </div>
            ) : status === "loading" ? (
              <div className="ask-loading">
                <span className="ask-spinner" aria-hidden="true" />
                Answering from the work below…
              </div>
            ) : status === "offline" || status === "error" ? (
              <div className="ask-offline">
                <p>Assistant unavailable right now — the rest of the portfolio still works. Here’s the deterministic tour:</p>
                <ul>
                  {projects.slice(0, 4).map(project => (
                    <li key={project.slug}>
                      <Link href={`/work/${project.slug}`} onClick={() => setOpen(false)}>
                        {project.number} {project.title} <ArrowUpRight size={12} />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/about" onClick={() => setOpen(false)}>
                      How I build <ArrowUpRight size={12} />
                    </Link>
                  </li>
                </ul>
              </div>
            ) : (
              <p className="ask-hint">
                Answers are grounded in the projects below and the actual repositories. If the assistant is offline, the
                tour stays available.
              </p>
            )}

            {status !== "loading" ? (
              <div className="ask-quick">
                {QUICK_QUESTIONS.map(q => (
                  <button type="button" key={q} onClick={() => void ask(q)}>
                    {q}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <form className="ask-form" onSubmit={submit}>
            <input
              ref={inputRef}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Ask about the work…"
              aria-label="Ask a question about the portfolio"
              maxLength={800}
              autoComplete="off"
            />
            <button type="submit" className="ask-send" aria-label="Send question" disabled={status === "loading"}>
              <Send size={14} />
            </button>
          </form>
        </section>
      ) : null}
    </>
  );
}