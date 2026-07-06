import { notFound } from "next/navigation";
import { ContentForm } from "~/components/pages/admin/content-form";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import {
  getCategoriesList,
  getEditableContent,
} from "~/server/content/admin-queries";

type EditContentPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditContentPage({
  params,
}: EditContentPageProps) {
  const { id } = await params;
  const [initial, categories] = await Promise.all([
    getEditableContent(id),
    getCategoriesList(),
  ]);

  if (!initial) {
    notFound();
  }

  return (
    <AdminShell
      title="edit content"
      description="update body content, metadata, taxonomy, publication status, and SEO fields."
    >
      <ContentForm mode="edit" initial={initial} categories={categories} />
    </AdminShell>
  );
}
