"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { deleteTag, saveTag } from "~/server/content/actions";

type TagRow = {
  id: string;
  name: string;
  slug: string;
  items: number;
};

const inputClass =
  "border-border/65 bg-background/60 text-foreground placeholder:text-muted-foreground min-h-10 w-full border px-3 text-sm";

export function TagManager({ tags }: { tags: TagRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState("");

  function handleCreate() {
    setError("");
    startTransition(async () => {
      const result = await saveTag({ name, slug });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setName("");
      setSlug("");
      router.refresh();
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteTag(id);
      router.refresh();
    });
  }

  return (
    <div className="grid gap-4">
      <div className="border-border/65 bg-card/45 flex flex-wrap items-center gap-3 border p-4">
        <input
          className={`${inputClass} sm:w-56`}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="tag name"
        />
        <input
          className={`${inputClass} sm:w-56`}
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          placeholder="slug (optional)"
        />
        <Button
          type="button"
          onClick={handleCreate}
          disabled={pending || !name.trim()}
          className="gap-2 rounded-none"
        >
          <PlusIcon className="h-4 w-4" />
          add tag
        </Button>
        {error && <p className="text-destructive w-full text-sm">{error}</p>}
      </div>

      <div className="border-border/65 overflow-x-auto border">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm">
          <thead className="bg-card/50 text-muted-foreground">
            <tr>
              {["name", "slug", "items", ""].map((column) => (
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
            {tags.map((tag) => (
              <tr key={tag.id} className="bg-background/45">
                <td className="border-border/45 border-b px-4 py-3 font-medium">
                  {tag.name}
                </td>
                <td className="border-border/45 border-b px-4 py-3">
                  {tag.slug}
                </td>
                <td className="border-border/45 border-b px-4 py-3">
                  {tag.items}
                </td>
                <td className="border-border/45 border-b px-4 py-3">
                  <button
                    type="button"
                    onClick={() => handleDelete(tag.id)}
                    disabled={pending}
                    className="text-muted-foreground hover:text-destructive inline-flex items-center gap-1.5 text-sm transition-colors"
                  >
                    <Trash2Icon className="h-4 w-4" />
                    delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
