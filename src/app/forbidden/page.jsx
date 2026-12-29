"use client"
import Link from "next/link";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";

const ForbiddenPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <div className="max-w-md w-full text-center">

        <div className="flex justify-center mb-6">
          <div className="h-24 w-24 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center">
            <ShieldAlert size={48} className="text-red-500" />
          </div>
        </div>

        <h1 className="text-7xl font-bold text-slate-900 dark:text-white">
          403
        </h1>

        <h2 className="text-2xl font-semibold mt-4 text-slate-800 dark:text-slate-100">
          Access Forbidden!
        </h2>

        <p className="text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
          Sorry, you do not have permission to access this page.
          Please contact the administrator if you think this is a mistake.
        </p>

        <div className="flex items-center justify-center gap-3 mt-8">
          <Link
            href="/"
            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
          >
            <Home size={18} />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <p className="text-xs text-slate-400 mt-10">
          Error Code: 403 | Forbidden Access
        </p>

      </div>
    </div>
  );
};

export default ForbiddenPage;
