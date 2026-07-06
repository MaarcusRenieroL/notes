import { AdminShell } from "~/components/pages/admin/admin-shell";
import { CategoryManager } from "~/components/pages/admin/category-manager";
import { getCategoriesList } from "~/server/content/admin-queries";

export default async function AdminCategoriesPage() {
  const categoryRows = await getCategoriesList();

  return (
    <AdminShell
      title="categories"
      description="manage parent and child shelves for technologies, DSA topics, platforms, and cheatsheet groups."
    >
      <CategoryManager categories={categoryRows} />
    </AdminShell>
  );
}
