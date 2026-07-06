"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { CopyIcon, Trash2Icon, UploadIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { deleteMedia } from "~/server/content/actions";

type MediaRow = {
  id: string;
  fileName: string;
  url: string;
  mimeType: string;
  size: number;
};

function formatSize(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1_000) return `${Math.round(bytes / 1_000)} KB`;
  return `${bytes} B`;
}

export function MediaManager({ media }: { media: MediaRow[] }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  async function handleUpload(file: File) {
    setError("");
    setUploading(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/media/upload", {
        method: "POST",
        body,
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "Upload failed.");
        return;
      }
      router.refresh();
    } catch {
      setError("Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleCopy(url: string) {
    void navigator.clipboard?.writeText(url);
    setCopied(url);
    window.setTimeout(() => setCopied(""), 1500);
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteMedia(id);
      router.refresh();
    });
  }

  return (
    <div className="grid gap-4">
      <div className="border-border/65 bg-card/45 flex flex-wrap items-center gap-3 border p-4">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,application/pdf"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void handleUpload(file);
          }}
          className="hidden"
        />
        <Button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="gap-2 rounded-none"
        >
          <UploadIcon className="h-4 w-4" />
          {uploading ? "uploading..." : "upload file"}
        </Button>
        <span className="text-muted-foreground text-xs">
          images or PDF, up to 5MB
        </span>
        {error && <p className="text-destructive w-full text-sm">{error}</p>}
      </div>

      <div className="border-border/65 overflow-x-auto border">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="bg-card/50 text-muted-foreground">
            <tr>
              {["file", "type", "size", "url", ""].map((column) => (
                <th
                  key={column}
                  className="border-border/65 border-b px-4 py-3 font-medium"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {media.length === 0 ? (
              <tr className="bg-background/45">
                <td
                  colSpan={5}
                  className="text-muted-foreground border-border/45 border-b px-4 py-6 text-center"
                >
                  No media uploaded yet.
                </td>
              </tr>
            ) : (
              media.map((item) => (
                <tr key={item.id} className="bg-background/45">
                  <td className="border-border/45 border-b px-4 py-3 font-medium">
                    {item.fileName}
                  </td>
                  <td className="border-border/45 border-b px-4 py-3">
                    {item.mimeType}
                  </td>
                  <td className="border-border/45 border-b px-4 py-3">
                    {formatSize(item.size)}
                  </td>
                  <td className="border-border/45 border-b px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.url)}
                      className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
                    >
                      <CopyIcon className="h-3.5 w-3.5" />
                      {copied === item.url ? "copied" : item.url}
                    </button>
                  </td>
                  <td className="border-border/45 border-b px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      disabled={pending}
                      className="text-muted-foreground hover:text-destructive inline-flex items-center gap-1.5 text-sm transition-colors"
                    >
                      <Trash2Icon className="h-4 w-4" />
                      delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
