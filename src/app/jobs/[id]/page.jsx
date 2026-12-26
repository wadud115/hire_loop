import { getJobById } from "@/lib/api/jobs";
import Link from "next/link";
import { notFound } from "next/navigation";

const JobDetailsPage = async ({ params }) => {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) return notFound();

  const {
    title,
    companyName,
    companyLogo,
    category,
    type,
    city,
    minSalary,
    maxSalary,
    deadline,
    responsibilities,
    requirements,
    benefits,
  } = job;

  return (
    <section className="min-h-screen bg-[#111] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">


<Link
  href="/jobs"
  className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
>
  ← Back to All Jobs
</Link>
        {/* Company & Job Header */}
        <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-6 md:p-10">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={companyLogo}
                alt={companyName}
                className="h-16 w-16 rounded-xl bg-white object-contain p-2"
              />

              <div>
                <h2 className="text-lg font-semibold">
                  {companyName}
                </h2>
                <p className="text-sm text-gray-400">
                  Verified Company
                </p>
              </div>
            </div>

            <span className="w-fit rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-400">
              Active Job
            </span>
          </div>

          <div className="mt-8">
            <h1 className="text-3xl font-bold md:text-4xl">
              {title}
            </h1>

            <div className="mt-5 flex flex-wrap gap-3">
              {[category, type, city].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-400">Salary Range</p>
              <h3 className="mt-1 text-2xl font-bold text-blue-400">
                {Number(minSalary).toLocaleString()} –{" "}
                {Number(maxSalary).toLocaleString()}
              </h3>
            </div>

            <div>
              <p className="text-sm text-gray-400">Application Deadline</p>
              <h3 className="mt-1 font-semibold">
                {new Date(deadline).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </h3>
            </div>

            <Link
              href={`/jobs/${id}/apply`}
              className="rounded-xl bg-blue-600 px-8 py-3 text-center font-semibold transition hover:bg-blue-700"
            >
              Apply Now
            </Link>
          </div>
        </div>

        {/* Job Information */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">

          <div className="space-y-6 md:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-6">
              <h2 className="mb-4 text-xl font-bold">Job Responsibilities</h2>
              <p className="leading-7 text-gray-400">
                {responsibilities}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-6">
              <h2 className="mb-4 text-xl font-bold">Requirements</h2>
              <p className="leading-7 text-gray-400">
                {requirements}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-6">
              <h2 className="mb-4 text-xl font-bold">Benefits</h2>
              <p className="leading-7 text-gray-400">
                {benefits}
              </p>
            </div>
          </div>

          {/* Job Summary */}
          <div className="h-fit rounded-2xl border border-white/10 bg-[#1b1b1b] p-6">
            <h2 className="mb-5 text-xl font-bold">Job Summary</h2>

            <div className="space-y-5 text-sm">
              <div>
                <p className="text-gray-500">Company</p>
                <p className="mt-1 font-medium">{companyName}</p>
              </div>

              <div>
                <p className="text-gray-500">Job Title</p>
                <p className="mt-1 font-medium">{title}</p>
              </div>

              <div>
                <p className="text-gray-500">Job Category</p>
                <p className="mt-1 font-medium">{category}</p>
              </div>

              <div>
                <p className="text-gray-500">Employment Type</p>
                <p className="mt-1 font-medium">{type}</p>
              </div>

              <div>
                <p className="text-gray-500">Location</p>
                <p className="mt-1 font-medium">{city}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default JobDetailsPage;