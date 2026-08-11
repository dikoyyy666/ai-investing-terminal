import MainLayout from "@/components/layout/MainLayout";
import AIStocksGrid from "@/components/dashboard/AIStocksGrid";

export default function AIStocksPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-[1600px] space-y-8">

        <section>
          <p className="text-sm font-medium text-blue-400">
            AI STOCKS
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            AI Leaders
          </h1>

          <p className="mt-2 max-w-3xl text-slate-400">
            Track leading AI, semiconductor and cloud companies.
          </p>
        </section>

        <AIStocksGrid />

      </div>
    </MainLayout>
  );
}