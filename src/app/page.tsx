import { Categories } from "~/components/pages/home/categories";
import { FeaturedNotes } from "~/components/pages/home/featured-notes";
import { Header } from "~/components/pages/home/header";
import { PublishingFlow } from "~/components/pages/home/publishing-flow";

export default function HomePage() {
  return (
    <main className="flex w-full flex-col gap-14">
      <Header />
      <Categories />
      <FeaturedNotes />
      <PublishingFlow />
    </main>
  );
}
