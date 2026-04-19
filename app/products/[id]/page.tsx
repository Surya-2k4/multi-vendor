import Link from "next/link";
import { prisma } from "@/lib/prisma";

type ProductPageProps = {
  params: { id: string };
};

const fallbackProduct = {
  id: "fallback-1",
  name: "Handwoven Silk Shawl",
  description: "A delicate silk shawl handcrafted by women weavers from the Mekong Highlands.",
  story: "For generations, our community has spun silk by hand, weaving the threads of our heritage into every shawl.",
  price: 48.5,
  status: "APPROVED",
  images: ["/products/shawl-1.jpg"],
  location: { id: "mekong", name: "Mekong Highlands", region: "North East" },
};

export default async function ProductPage({ params }: ProductPageProps) {
  let product = fallbackProduct;

  if (process.env.DATABASE_URL) {
    try {
      const dbProduct = await prisma.product.findUnique({
        where: { id: params.id },
        include: { location: true },
      });
      if (dbProduct) {
        product = dbProduct;
      }
    } catch (error) {
      console.warn("Prisma database unavailable:", error);
    }
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-lg shadow-slate-200">
          <h1 className="text-2xl font-semibold text-slate-950">Product not found</h1>
          <p className="mt-3 text-slate-600">The product you are looking for may have been removed or is not approved yet.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-amber-700 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800">
            Return to marketplace
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8 rounded-3xl bg-white p-8 shadow-lg shadow-green-200">
          <img src={product.images[0] || "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop"} alt={product.name} className="h-[360px] w-full rounded-3xl object-cover" />
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.24em] text-green-700 font-semibold">
              <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-800">{product.location.name}</span>
              <span className="inline-block px-3 py-1 rounded-full bg-yellow-100 text-yellow-800">{product.status.toLowerCase()}</span>
            </div>
            <h1 className="text-4xl font-semibold text-emerald-950">{product.name}</h1>
            <p className="text-lg leading-8 text-emerald-800">{product.description}</p>
          </div>
          <div className="space-y-4 rounded-3xl border border-green-200 bg-green-50 p-6">
            <h2 className="text-xl font-semibold text-emerald-950">🌾 Growing story</h2>
            <p className="text-emerald-800 leading-7">{product.story}</p>
          </div>
        </div>

        <aside className="space-y-6 rounded-3xl bg-white p-8 shadow-lg shadow-green-200">
          <div className="rounded-3xl bg-gradient-to-br from-green-100 to-amber-100 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-green-700 font-semibold">Fair price</p>
            <p className="mt-4 text-4xl font-semibold text-emerald-950">${product.price.toFixed(2)}</p>
          </div>
          <div className="space-y-4 rounded-3xl border border-green-200 bg-green-50 p-6">
            <h2 className="text-xl font-semibold text-emerald-950">🌱 Farm impact</h2>
            <p className="text-emerald-800 leading-7">Your purchase directly supports tribal farming practices, environmental stewardship, and food sovereignty programs.</p>
          </div>
          <button className="w-full rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800">
            Add to harvest basket
          </button>
          <Link href="/" className="block text-center text-sm font-semibold text-green-700 hover:text-green-900">
            ← Back to marketplace
          </Link>
        </aside>
      </div>
    </main>
  );
}
