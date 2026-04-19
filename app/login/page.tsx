"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/");
    } else {
      const json = await res.json();
      setError(json?.message || "Login failed. Please check your credentials.");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-lg shadow-green-200">
        <h1 className="text-3xl font-semibold text-emerald-950">Welcome back</h1>
        <p className="mt-2 text-sm text-emerald-700">Sign in to manage your harvests, orders, and community stories.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">Email</label>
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
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-sm text-emerald-700">
          New to our community?{' '}
          <Link href="/register" className="font-semibold text-green-700 hover:text-green-900">
            Create an account
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
