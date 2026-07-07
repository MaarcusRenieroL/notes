"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { deleteTag, saveTag } from "~/server/content/actions";

type TagRow = {
  id: string;
  name: string;
  slug: string;
  items: number;
};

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
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="tag name"
          className="sm:w-56"
        />
        <Input
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          placeholder="slug (optional)"
          className="sm:w-56"
        />
        <Button
          type="button"
          onClick={handleCreate}
          disabled={pending || !name.trim()}
          className="gap-2"
        >
          <PlusIcon className="h-4 w-4" />
          add tag
        </Button>
        {error && <p className="text-destructive w-full text-sm">{error}</p>}
      </div>

      <div className="border-border/65 overflow-x-auto border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>name</TableHead>
              <TableHead>slug</TableHead>
              <TableHead>items</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {tags.map((tag) => (
              <TableRow key={tag.id}>
                <TableCell className="font-medium">{tag.name}</TableCell>
                <TableCell>{tag.slug}</TableCell>
                <TableCell>{tag.items}</TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(tag.id)}
                    disabled={pending}
                    className="text-muted-foreground hover:text-destructive gap-1.5"
                  >
                    <Trash2Icon className="h-4 w-4" />
                    delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
