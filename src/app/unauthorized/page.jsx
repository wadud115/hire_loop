
"use client";

import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#0b0f19] px-4 py-10 text-white">

      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8 text-center shadow-xl">

        {/* Shield Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="42"
            height="42"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
            <path d="m9.5 9.5 5 5m0-5-5 5" />
          </svg>
        </div>

        {/* Content */}
        <p className="mt-6 text-sm font-bold tracking-widest text-red-400">
          ERROR 403
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Access Denied!
        </h1>

        <p className="mt-4 text-sm leading-6 text-gray-400">
          You do not have permission to access this page.
          Please contact your administrator or switch to an
          authorized account.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3">

          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold transition hover:bg-indigo-500"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />
            </svg>
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 px-5 py-3 text-sm font-medium text-gray-300 transition hover:bg-gray-800"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Go Back
          </button>

        </div>

        <p className="mt-8 text-xs text-gray-600">
          © {new Date().getFullYear()} HireLoop. All rights reserved.
        </p>

      </div>
    </main>
  );
}
