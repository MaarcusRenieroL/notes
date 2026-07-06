"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { deleteCategory, saveCategory } from "~/server/content/actions";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  parent: string;
  items: number;
};

const inputClass =
  "border-border/65 bg-background/60 text-foreground placeholder:text-muted-foreground min-h-10 w-full border px-3 text-sm";

export function CategoryManager({
  categories,
}: {
  categories: CategoryRow[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [parentId, setParentId] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleCreate() {
    setError("");
    startTransition(async () => {
      const result = await saveCategory({
        name,
        slug,
        description,
        parentId: parentId || null,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setName("");
      setSlug("");
      setParentId("");
      setDescription("");
      router.refresh();
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteCategory(id);
      router.refresh();
    });
  }

  return (
    <div className="grid gap-4">
      <div className="border-border/65 bg-card/45 grid gap-3 border p-4 sm:grid-cols-2">
        <input
          className={inputClass}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="name (e.g. React)"
        />
        <input
          className={inputClass}
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          placeholder="slug (optional)"
        />
        <select
          className={inputClass}
          value={parentId}
          onChange={(event) => setParentId(event.target.value)}
        >
          <option value="">— no parent —</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <input
          className={inputClass}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="description"
        />
        <div className="sm:col-span-2">
          <Button
            type="button"
            onClick={handleCreate}
            disabled={pending || !name.trim()}
            className="gap-2 rounded-none"
          >
            <PlusIcon className="h-4 w-4" />
            add category
          </Button>
          {error && <p className="text-destructive mt-2 text-sm">{error}</p>}
        </div>
      </div>

      <div className="border-border/65 overflow-x-auto border">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead className="bg-card/50 text-muted-foreground">
            <tr>
              {["name", "slug", "parent", "items", ""].map((column) => (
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
            {categories.map((category) => (
              <tr key={category.id} className="bg-background/45">
                <td className="border-border/45 border-b px-4 py-3 font-medium">
                  {category.name}
                </td>
                <td className="border-border/45 border-b px-4 py-3">
                  {category.slug}
                </td>
                <td className="border-border/45 border-b px-4 py-3">
                  {category.parent}
                </td>
                <td className="border-border/45 border-b px-4 py-3">
                  {category.items}
                </td>
                <td className="border-border/45 border-b px-4 py-3">
                  <button
                    type="button"
                    onClick={() => handleDelete(category.id)}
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
