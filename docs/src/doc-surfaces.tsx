import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { useHydrated } from "./preview-controls";

type RegistryFile = { path: string; content: string };

export function RegistrySource({ slug }: { slug: string }) {
  const [files, setFiles] = useState<RegistryFile[] | null>();
  const [selected, setSelected] = useState(0);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const abort = new AbortController();
    fetch("/r/" + slug + ".json", { signal: abort.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Source unavailable");
        const item: { files: RegistryFile[] } = await response.json();
        if (!abort.signal.aborted) setFiles(item.files);
      })
      .catch(() => {
        if (!abort.signal.aborted) setFiles(null);
      });
    return () => abort.abort();
  }, [slug, attempt]);
  const file = files?.[selected];
  if (!file)
    return (
      <p role="status" className="demo-message">
        {files === undefined ? (
          "Loading source…"
        ) : (
          <>
            Source unavailable.{" "}
            <button
              type="button"
              className="underline"
              onClick={() => {
                setFiles(undefined);
                setAttempt((value) => value + 1);
              }}
            >
              Retry source
            </button>
          </>
        )}
      </p>
    );
  return (
    <div className="source-browser">
      <label>
        <span>Registry file</span>
        <select value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
          {files?.map((item, index) => (
            <option key={item.path} value={index}>
              {item.path.replace(/^src\/components\/(?:liquid-glass\/)?/, "")}
            </option>
          ))}
        </select>
      </label>
      <CopyBlock key={file.path} text={file.content} label="Copy source file" />
    </div>
  );
}

export function CopyBlock({ text, label = "Copy code" }: { text: string; label?: string }) {
  const [result, setResult] = useState<{ text: string; copied: boolean }>();
  const ready = useHydrated();
  const request = useRef(0);
  const copied = result?.text === text && result.copied;
  const failed = result?.text === text && !result.copied;
  useEffect(() => {
    if (!result?.copied) return;
    const timer = setTimeout(() => setResult(undefined), 1600);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    const id = ++request.current;
    try {
      await navigator.clipboard.writeText(text);
      if (id === request.current) setResult({ text, copied: true });
    } catch {
      if (id === request.current) setResult({ text, copied: false });
    }
  }

  return (
    <div className="copy-block">
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
      <button
        type="button"
        aria-label={copied ? "Copied" : label}
        title={copied ? "Copied" : label}
        disabled={!ready}
        onClick={copy}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span role="status" className={failed ? "copy-error" : "sr-only"}>
        {failed
          ? "Clipboard unavailable. Select and copy the text manually."
          : copied
            ? "Copied"
            : ""}
      </span>
    </div>
  );
}

export function MaterialStage({
  children,
  className = "",
  scene = false,
}: {
  children: ReactNode;
  className?: string;
  scene?: boolean;
}) {
  return (
    <div className={`material-stage ${className}`} data-scene={scene || undefined}>
      {scene ? (
        <img className="stage-photo" data-glisse-backdrop="" src="/material-lake.webp" alt="" />
      ) : (
        <span className="stage-light" aria-hidden="true" />
      )}
      <div className="stage-content">{children}</div>
    </div>
  );
}
