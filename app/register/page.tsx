"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER");
  const [locationId, setLocationId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role, locationId: role === "TRIBAL_HEAD" ? locationId : undefined }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/login");
    } else {
      const json = await res.json();
      setError(json?.message || "Registration failed. Please check your details.");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-lg shadow-green-200">
        <h1 className="text-3xl font-semibold text-emerald-950">Join the harvest</h1>
        <p className="mt-2 text-sm text-emerald-700">Register as a customer or tribal farmer to connect with our sustainable agriculture network.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-emerald-700">Full name</label>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-emerald-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
              required
            />
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-emerald-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-emerald-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
              required
            />
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-emerald-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-emerald-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
              required
            />
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-emerald-700">I am a</label>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="w-full rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-emerald-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
            >
              <option value="CUSTOMER">Customer / Buyer</option>
              <option value="TRIBAL_HEAD">Tribal Farmer / Producer</option>
            </select>
          </div>
          {role === "TRIBAL_HEAD" ? (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-emerald-700">Farm location ID</label>
              <input
                value={locationId}
                onChange={(event) => setLocationId(event.target.value)}
                placeholder="Enter farm region ID"
                className="w-full rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-emerald-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
                required
              />
            </div>
          ) : null}

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-sm text-emerald-700">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-green-700 hover:text-green-900">
            Sign in
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
