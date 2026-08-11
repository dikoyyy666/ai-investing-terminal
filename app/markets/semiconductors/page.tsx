import MainLayout from "@/components/layout/MainLayout";
import SemiconductorProxyCard from "@/components/dashboard/SemiconductorProxyCard";
import SemiconductorProxyTable from "@/components/dashboard/SemiconductorProxyTable";

export default function SemiconductorsPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-[1600px] space-y-8">

        {/* PAGE HEADER */}
        <section>
          <p className="text-sm font-medium text-blue-400">
            MARKETS / SEMICONDUCTORS
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Semiconductor Valuation
          </h1>

          <p className="mt-2 max-w-3xl text-slate-400">
            Analyze semiconductor Forward P/E,
            earnings yield, holdings coverage and
            data quality using the SOXX
            holdings-based valuation proxy.
          </p>
        </section>

        {/* VALUATION SUMMARY */}
        <section>
          <div className="mb-4">
            <p className="text-sm font-medium text-blue-400">
              VALUATION MODEL
            </p>

            <h2 className="mt-1 text-xl font-semibold text-white">
              SOXX Forward Valuation Proxy
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Holdings-weighted forward earnings
              yield model.
            </p>
          </div>

          <SemiconductorProxyCard />
        </section>

        {/* HOLDINGS TABLE */}
        <section>
          <div className="mb-4">
            <p className="text-sm font-medium text-blue-400">
              HOLDINGS
            </p>

            <h2 className="mt-1 text-xl font-semibold text-white">
              Semiconductor Holdings Breakdown
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review individual company weights,
              Forward P/E, earnings yield, source
              quality and verification status.
            </p>
          </div>

          <SemiconductorProxyTable />
        </section>

        {/* MODEL DISCLOSURE */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm font-medium text-white">
            Model Disclosure
          </p>

          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-400">
            This valuation model is a
            holdings-based proxy and is not an
            official PHLX Semiconductor Index
            Forward P/E. Forward valuation data
            can vary across providers because of
            differences in analyst estimates,
            earnings definitions and index
            methodology.
          </p>
        </section>

      </div>
    </MainLayout>
  );
}