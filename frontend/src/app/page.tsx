"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [health, setHealth] = useState<{ status: string; database: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHealth() {
      try {
        const res = await fetch("http://localhost:8000/api/health");
        if (!res.ok) {
          throw new Error("Failed to fetch health check");
        }
        const data = await res.json();
        setHealth(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An error occurred");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchHealth();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-8">
      <main className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          Full-Stack Setup
        </h1>

        <div className="space-y-4">
          <div className="p-4 rounded bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Backend Status
            </h2>
            {loading ? (
              <p className="text-gray-600 dark:text-gray-300">Loading...</p>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : (
              <div>
                <p className="text-gray-900 dark:text-white mb-1">
                  <span className="font-medium">API:</span> {health?.status}
                </p>
                <p className="text-gray-900 dark:text-white">
                  <span className="font-medium">Database:</span> {health?.database}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
