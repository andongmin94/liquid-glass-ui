import { useEffect, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

export function CopyBlock({ text, label = "Copy code" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <div className="copy-block">
      <pre><code>{text}</code></pre>
      <button type="button" aria-label={copied ? "Copied" : label} title={copied ? "Copied" : label}
        onClick={() => void navigator.clipboard.writeText(text).then(() => setCopied(true))}>
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
}

export function MaterialStage({ children, className = "", scene = false }: { children: ReactNode; className?: string; scene?: boolean }) {
  return <div className={`material-stage ${className}`} data-scene={scene || undefined}>
    {scene ? <img className="stage-photo" data-glisse-backdrop="" src="/material-lake.webp" alt="" /> : <span className="stage-light" aria-hidden="true" />}
    <div className="stage-content">{children}</div>
  </div>;
}
