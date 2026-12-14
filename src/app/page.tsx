import { getScentQuestCatalog } from "@/lib/scent-quest-catalog";
import ScentQuestClient from "@/components/ScentQuestClient";

export default function HomePage() {
  const initialCatalog = getScentQuestCatalog();

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      <main className="flex-1 py-6 sm:py-8">
        <ScentQuestClient initialCatalog={initialCatalog} />
      </main>
    </div>
  );
}
