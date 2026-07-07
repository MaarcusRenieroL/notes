"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { CopyIcon, Trash2Icon } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { UploadButton } from "~/libs/uploadthing";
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
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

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
      <div className="border-border/65 bg-card/45 flex flex-wrap items-center gap-4 border p-4">
        <UploadButton
          endpoint="mediaUploader"
          onClientUploadComplete={() => {
            setError("");
            router.refresh();
          }}
          onUploadError={(err: Error) => setError(err.message)}
          appearance={{
            button:
              "bg-primary text-primary-foreground hover:bg-primary/90 h-9 rounded-md px-4 text-sm font-medium ut-uploading:cursor-not-allowed ut-uploading:opacity-70",
            allowedContent: "text-muted-foreground text-xs",
          }}
        />
        <span className="text-muted-foreground text-xs">
          images or PDF, up to 8MB — stored on UploadThing
        </span>
        {error && <p className="text-destructive w-full text-sm">{error}</p>}
      </div>

      <div className="border-border/65 overflow-x-auto border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>file</TableHead>
              <TableHead>type</TableHead>
              <TableHead>size</TableHead>
              <TableHead>url</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {media.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-muted-foreground py-6 text-center"
                >
                  No media uploaded yet.
                </TableCell>
              </TableRow>
            ) : (
              media.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.fileName}</TableCell>
                  <TableCell>{item.mimeType}</TableCell>
                  <TableCell>{formatSize(item.size)}</TableCell>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.url)}
                      className="text-muted-foreground hover:text-primary inline-flex max-w-[16rem] items-center gap-1.5 truncate font-mono text-xs transition-colors"
                    >
                      <CopyIcon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {copied === item.url ? "copied" : item.url}
                      </span>
                    </button>
                  </TableCell>
                  <TableCell>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(item.id)}
                      disabled={pending}
                      className="text-muted-foreground hover:text-destructive gap-1.5"
                    >
                      <Trash2Icon className="h-4 w-4" />
                      delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
