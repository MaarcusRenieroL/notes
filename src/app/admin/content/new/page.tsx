import { ContentForm } from "~/components/pages/admin/content-form";
import { AdminShell } from "~/components/pages/admin/admin-shell";
import { getCategoriesList } from "~/server/content/admin-queries";

export default async function NewContentPage() {
  const categories = await getCategoriesList();

  return (
    <AdminShell
      title="new content"
      description="draft a note with metadata, taxonomy, markdown content, preview controls, and SEO fields."
    >
      <ContentForm mode="create" initial={null} categories={categories} />
    </AdminShell>
  );
}
