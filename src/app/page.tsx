import { Categories } from "~/components/pages/home/categories";
import { FeaturedNotes } from "~/components/pages/home/featured-notes";
import { Header } from "~/components/pages/home/header";
import { PublishingFlow } from "~/components/pages/home/publishing-flow";
import { getPublishedNotes } from "~/server/content/queries";

export default async function HomePage() {
  const notes = await getPublishedNotes();

  return (
    <main className="flex w-full flex-col gap-14">
      <Header />
      <Categories />
      <FeaturedNotes notes={notes.slice(0, 3)} />
      <PublishingFlow />
    </main>
  );
}
