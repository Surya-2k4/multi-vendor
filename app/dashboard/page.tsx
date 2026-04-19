import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-3xl bg-white p-8 shadow-lg shadow-green-200">
          <p className="text-sm uppercase tracking-[0.24em] text-green-700 font-semibold">🌾 Dashboard</p>
          <h1 className="mt-4 text-3xl font-semibold text-emerald-950">Tribal farm network</h1>
          <p className="mt-3 text-emerald-700">Manage harvests, track approvals, and build community through shared agricultural practices and stories.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link href="/" className="rounded-3xl border border-green-200 bg-white p-6 text-left shadow-sm transition hover:shadow-md hover:border-green-300">
            <h2 className="text-xl font-semibold text-emerald-950">🌾 Browse all harvests</h2>
            <p className="mt-2 text-emerald-700">Explore approved products and the farming stories from tribal communities worldwide.</p>
          </Link>
          <Link href="/login" className="rounded-3xl border border-green-200 bg-white p-6 text-left shadow-sm transition hover:shadow-md hover:border-green-300">
            <h2 className="text-xl font-semibold text-emerald-950">🔐 Sign in</h2>
            <p className="mt-2 text-emerald-700">Authenticate to submit harvests, manage approvals, and join the network.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
