import Link from "next/link";
import { prisma } from "@/lib/prisma";

type HomeProps = {
  searchParams?: Promise<{ location?: string }>;
};

const sampleLocations = [
  { id: "mekong", name: "Mekong Highlands", region: "North East" },
  { id: "sundarbans", name: "Sundarbans Delta", region: "South East" },
  { id: "thar", name: "Thar Heritage", region: "West" },
];

const sampleProducts = [
  {
    id: "fallback-1",
    name: "Handwoven Silk Shawl",
    description: "A delicate silk shawl handcrafted by women weavers from the Mekong Highlands.",
    story: "For generations, our community has spun silk by hand, weaving the threads of our heritage into every shawl.",
    price: 48.5,
    status: "APPROVED",
    images: ["/products/shawl-1.jpg"],
    location: { id: "mekong", name: "Mekong Highlands", region: "North East" },
  },
];

const getLocations = async () => {
  if (!process.env.DATABASE_URL) return sampleLocations;
  return prisma.location.findMany({ orderBy: { name: "asc" } });
};

const getProducts = async (location?: string) => {
  if (!process.env.DATABASE_URL) return sampleProducts;
  return prisma.product.findMany({
    where: {
      status: "APPROVED",
      location: location ? { name: location } : undefined,
    },
    include: { location: true },
    orderBy: { createdAt: "desc" },
  });
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  let locations = sampleLocations;
  let products = sampleProducts;
  const activeLocation = params?.location;

  if (process.env.DATABASE_URL) {
    try {
      locations = await getLocations();
      products = await getProducts(activeLocation);
    } catch (error) {
      console.warn("Prisma database unavailable:", error);
    }
  }

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-gradient-to-br from-green-100 via-amber-50 to-orange-100 p-8 shadow-lg shadow-green-200/50 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.24em] text-green-700 font-semibold">Sustainable agriculture & tribal heritage</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl">
                Harvest stories from tribal lands.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-emerald-800">
                Discover sustainably-grown products and traditional farming practices that connect tribal communities with conscious consumers worldwide.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login" className="inline-flex items-center justify-center rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800">
                  Sign in
                </Link>
                <Link href="/register" className="inline-flex items-center justify-center rounded-full border border-green-300 bg-white px-6 py-3 text-sm font-semibold text-green-900 transition hover:border-green-400 hover:bg-green-50">
                  Create account
                </Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">Featured region</p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">{locations[0]?.name || "Local community"}</p>
                <p className="mt-4 text-sm leading-6 text-slate-600">Discover hand-selected crafts and authentic stories from the region’s producers.</p>
              </div>
              <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-sm shadow-slate-900/10">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Impact</p>
                <p className="mt-3 text-2xl font-semibold">Fair wages for tribal makers</p>
                <p className="mt-4 text-sm leading-6 text-slate-200">Every purchase supports community development, education, and cultural preservation.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-emerald-950">Harvest marketplace</h2>
            <p className="mt-2 text-sm text-emerald-700">Filter products by tribal location and learn the farming story behind each harvest.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/"
              className={`rounded-full px-4 py-2 text-sm ${!activeLocation ? "bg-green-700 text-white" : "border border-green-300 bg-white text-emerald-700"}`}
            >
              All regions
            </Link>
            {locations.map((location) => (
              <Link
                key={location.id}
                href={`/?location=${encodeURIComponent(location.name)}`}
                className={`rounded-full px-4 py-2 text-sm ${activeLocation === location.name ? "bg-green-700 text-white" : "border border-green-300 bg-white text-emerald-700"}`}
              >
                {location.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-green-300 bg-white p-10 text-center text-emerald-600">
              No approved harvests found for this region.
            </div>
          ) : (
            products.map((product) => (
              <article key={product.id} className="group overflow-hidden rounded-3xl border border-green-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 to-green-100">
                  <img alt={product.name} src={product.images[0] || "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=375&fit=crop"} className="h-full w-full object-cover" />
                </div>
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.24em] text-green-700 font-semibold">
                    <span>{product.location.name}</span>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-green-800">{product.status.toLowerCase()}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-emerald-950">{product.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-emerald-700 line-clamp-3">{product.story}</p>
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-2">
                    <p className="text-lg font-semibold text-green-700">${product.price.toFixed(2)}</p>
                    <Link href={`/products/${product.id}`} className="text-sm font-semibold text-green-700 transition hover:text-green-900">
                      Read story →
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
