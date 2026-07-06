import { ContentForm } from "~/components/pages/admin/content-form";
import { AdminShell } from "~/components/pages/admin/admin-shell";

export default function NewContentPage() {
  return (
    <AdminShell
      title="new content"
      description="draft a note with metadata, taxonomy, markdown content, preview controls, and SEO fields."
    >
      <ContentForm mode="create" />
    </AdminShell>
  );
}
