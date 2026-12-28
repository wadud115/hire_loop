
import { getJobById } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react';
import JobApply from './JobApply';
import { getApplicationsByApplicant } from '@/lib/api/applications';
import { getPlanById } from '@/lib/api/plans';

const ApplyJobs = async ({ params }) => {
  const user = await getUserSession();
  const { id } = await params;

  if (!user) {
    redirect(`/auth/signin?redirect=/jobs/${id}/apply`);
  }

  if (user.role !== 'seeker') {
    return (
      <div className="mx-auto mt-16 max-w-xl rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500/10 text-2xl">
          ⚠️
        </div>
        <h2 className="text-xl font-bold text-white">
          Recruiter Account Detected!
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Recruiters cannot apply for jobs. Please create a Job Seeker account
          to apply.
        </p>
        <Link
          href="/auth/signup"
          className="mt-6 inline-block rounded-lg bg-yellow-500 px-5 py-2.5 font-semibold text-black transition hover:bg-yellow-400"
        >
          Create Job Seeker Account →
        </Link>
      </div>
    );
  }

  const applications = await getApplicationsByApplicant(user.id);
  const job = await getJobById(id);

  const plan = await getPlanById(user?.plan || "seeker_free") 



  const used = applications.length;
  const limit = plan.maxApplicationPerMonth;
  const percentage = Math.min((used / limit) * 100, 100);
  const canApply = used < limit;

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8">
          <Link
            href="/jobs"
            className="text-sm text-gray-400 transition hover:text-white"
          >
            ← Back to Jobs
          </Link>

          <h1 className="mt-5 text-xl font-bold tracking-tight sm:text-4xl">
            Apply for a Job
          </h1>
          <p className="mt-2 text-gray-400">
            Complete your application and take the next step in your career.
          </p>
        </div>

        {/* Usage Card */}
        <div className="mb-8 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">Monthly Application Usage</p>
              <h2 className="mt-1 text-2xl font-bold">
                {used} <span className="text-gray-500">/ {limit}</span>
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Current Plan: {plan.name}
              </p>
            </div>

            <div className="rounded-xl bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-400">
              {canApply ? 'Applications Available' : 'Limit Reached'}
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-800">
            <div
              className={`h-full rounded-full transition-all ${
                canApply ? 'bg-blue-500' : 'bg-red-500'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span>{used} applications used</span>
            <span>{Math.max(limit - used, 0)} remaining</span>
          </div>
        </div>

        {/* Upgrade Banner */}
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">Need more applications?</h3>
            <p className="mt-1 text-sm text-gray-400">
              Upgrade your plan to apply for more job opportunities.
            </p>
          </div>

          <Link
            href="/plans"
            className="shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-center text-sm font-semibold transition hover:bg-blue-500"
          >
            Explore Plans →
          </Link>
        </div>

        {/* Application Form */}
        {canApply ? (
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:p-8">
            <div className="mb-6 border-b border-gray-800 pb-5">
              <h2 className="text-xl font-bold">Application Details</h2>
              <p className="mt-1 text-sm text-gray-400">
                Fill in the required information to submit your application.
              </p>
            </div>

            <JobApply job={job} applicant={user} />
          </div>
        ) : (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <div className="text-3xl">🚫</div>
            <h2 className="mt-3 text-xl font-bold">
              Monthly Application Limit Reached
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
              You have used all your free applications. Upgrade your plan to
              continue applying for more opportunities.
            </p>
            <Link
              href="/plans"
              className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-500"
            >
              Upgrade Your Plan →
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default ApplyJobs;
