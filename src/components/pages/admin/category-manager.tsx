"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { deleteCategory, saveCategory } from "~/server/content/actions";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  parent: string;
  items: number;
};

export function CategoryManager({
  categories,
}: {
  categories: CategoryRow[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [parentId, setParentId] = useState("none");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleCreate() {
    setError("");
    startTransition(async () => {
      const result = await saveCategory({
        name,
        slug,
        description,
        parentId: parentId === "none" ? null : parentId,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setName("");
      setSlug("");
      setParentId("none");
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
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="name (e.g. React)"
        />
        <Input
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          placeholder="slug (optional)"
        />
        <Select value={parentId} onValueChange={setParentId}>
          <SelectTrigger>
            <SelectValue placeholder="— no parent —" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">— no parent —</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="description"
        />
        <div className="sm:col-span-2">
          <Button
            type="button"
            onClick={handleCreate}
            disabled={pending || !name.trim()}
            className="gap-2"
          >
            <PlusIcon className="h-4 w-4" />
            add category
          </Button>
          {error && <p className="text-destructive mt-2 text-sm">{error}</p>}
        </div>
      </div>

      <div className="border-border/65 overflow-x-auto border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>name</TableHead>
              <TableHead>slug</TableHead>
              <TableHead>parent</TableHead>
              <TableHead>items</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-medium">{category.name}</TableCell>
                <TableCell>{category.slug}</TableCell>
                <TableCell>{category.parent}</TableCell>
                <TableCell>{category.items}</TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(category.id)}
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
