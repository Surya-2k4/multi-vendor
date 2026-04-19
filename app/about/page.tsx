export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-12">
        <section className="rounded-3xl bg-white p-8 shadow-lg shadow-green-200 sm:p-12">
          <div className="mb-8 text-5xl">🌾</div>
          <h1 className="text-4xl font-bold text-emerald-950 sm:text-5xl">About Tribal Harvest</h1>
          <p className="mt-4 text-lg text-emerald-700">
            Connecting tribal communities with conscious consumers through sustainable agriculture and storytelling.
          </p>
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-lg shadow-green-200 sm:p-12">
          <h2 className="mb-6 text-3xl font-bold text-emerald-950">🌱 Our Mission</h2>
          <p className="mb-4 text-lg leading-8 text-emerald-800">
            Tribal Harvest is a social-impact platform dedicated to supporting indigenous farming communities. We believe that:
          </p>
          <ul className="space-y-4 text-emerald-800">
            <li className="flex gap-3">
              <span className="text-green-600">✓</span>
              <span><strong>Fair Trade Matters:</strong> Farmers deserve recognition and fair compensation for their sustainable practices.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-600">✓</span>
              <span><strong>Stories Shape Communities:</strong> Every harvest tells a story of resilience, tradition, and land stewardship.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-600">✓</span>
              <span><strong>Heritage is Valuable:</strong> Traditional agricultural knowledge preserves biodiversity and food sovereignty.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-600">✓</span>
              <span><strong>Direct Connection Works:</strong> By removing middlemen, we maximize impact and build trust between producers and consumers.</span>
            </li>
          </ul>
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-lg shadow-green-200 sm:p-12">
          <h2 className="mb-6 text-3xl font-bold text-emerald-950">🤝 How It Works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="mb-4 text-4xl">👨‍🌾</div>
              <h3 className="mb-2 font-bold text-emerald-950">Producers</h3>
              <p className="text-sm text-emerald-700">Tribal farmers submit sustainable harvests with authentic origin stories.</p>
            </div>
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="mb-4 text-4xl">✅</div>
              <h3 className="mb-2 font-bold text-emerald-950">Verification</h3>
              <p className="text-sm text-emerald-700">Our team reviews each product to ensure authenticity and sustainability practices.</p>
            </div>
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="mb-4 text-4xl">🌍</div>
              <h3 className="mb-2 font-bold text-emerald-950">Consumer</h3>
              <p className="text-sm text-emerald-700">Conscious buyers discover and support tribal communities directly.</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-gradient-to-br from-emerald-600 to-green-700 p-8 text-white shadow-lg sm:p-12">
          <h2 className="mb-6 text-3xl font-bold">🌳 Impact by Numbers</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-4xl font-bold">500+</p>
              <p className="mt-2 text-green-100">Tribal farmers supported</p>
            </div>
            <div>
              <p className="text-4xl font-bold">$2M+</p>
              <p className="mt-2 text-green-100">Direct payments to communities</p>
            </div>
            <div>
              <p className="text-4xl font-bold">10K+</p>
              <p className="mt-2 text-green-100">Conscious consumers joined</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-lg shadow-green-200 sm:p-12">
          <h2 className="mb-6 text-3xl font-bold text-emerald-950">📖 Stories from the Field</h2>
          <p className="mb-6 text-lg text-emerald-800">
            Storytelling is at the heart of what we do. Every product on Tribal Harvest comes with the producer's story—their traditions, challenges, and dreams. When you purchase, you're not just buying products; you're becoming part of their community journey.
          </p>
          <p className="text-emerald-700">
            Explore our marketplace to discover the real people behind every harvest and the lands they steward with care and respect.
          </p>
        </section>
      </div>
    </main>
  );
}
