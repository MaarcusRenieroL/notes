import { ContentForm } from "~/components/pages/admin/content-form";
import { AdminShell } from "~/components/pages/admin/admin-shell";

type EditContentPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditContentPage({
  params,
}: EditContentPageProps) {
  const { id } = await params;

  return (
    <AdminShell
      title="edit content"
      description="update body content, metadata, taxonomy, publication status, and SEO fields."
    >
      <ContentForm mode="edit" id={id} />
    </AdminShell>
  );
}
