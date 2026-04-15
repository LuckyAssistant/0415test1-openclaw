"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    (async () => {
      try {
        const resp = await fetch("/functions/api/redirect", {
          method: "GET",
        });

        if (!resp.ok) return;
        const json = await resp.json().catch(() => ({}));
        const redirectUrl = json?.redirectUrl;

        if (typeof redirectUrl === "string" && redirectUrl) {
          window.location.replace(redirectUrl);
        }
      } catch {}
    })();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-200 border-t-gray-900" />
          <p className="text-base font-medium text-gray-900">
            Redirecting to OpenClaw…
          </p>
        </div>
        <p className="mt-3 text-sm text-gray-500">
          If you are not redirected automatically, please refresh this page.
        </p>
      </div>
    </main>
  );
}
