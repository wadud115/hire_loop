
import Link from "next/link";
import Image from "next/image";

const JobCard = ({ job, company }) => {
  if (!job) return null;

  const companyName = company?.companyName || "Company";
  const companyLogo = job.companyLogo || company?.logo;

  const formatSalary = (salary) =>
    Number(salary).toLocaleString("en-US");

  const verified = company?.status === "approved";

  return (
    <div className="rounded-2xl border border-white/10 bg-[#1c1c1c] p-6 text-white transition hover:border-white/20">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#111]">
          {companyLogo && (
            <Image
              src={companyLogo}
              alt={companyName}
              width={55}
              height={55}
              className="h-full w-full object-contain p-2"
            />
          )}
        </div>

        {verified && (
          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
            ✓ VERIFIED
          </span>
        )}
      </div>

      {/* Company & Job */}
      <div className="mt-5">
        <p className="text-sm text-gray-400">{companyName}</p>

        <h2 className="mt-1 text-xl font-semibold">
          {job.title}
        </h2>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-400">
          {job.responsibilities}
        </p>
      </div>

      {/* Job Information */}
      <div className="mt-5 flex flex-wrap gap-2">
        {[job.category, job.type, job.city].filter(Boolean).map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-300"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Salary */}
      <div className="mt-5">
        <p className="text-xs text-gray-500">Salary Range</p>
        <p className="mt-1 text-lg font-semibold text-white">
          ৳{formatSalary(job.minSalary)} - ৳
          {formatSalary(job.maxSalary)}
          <span className="ml-1 text-xs font-normal text-gray-400">
            / month
          </span>
        </p>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
        <div>
          <p className="text-xs text-gray-500">Deadline</p>
          <p className="mt-1 text-sm text-gray-300">
            {job.deadline}
          </p>
        </div>

        <Link
          href={`/jobs/${job._id}`}
          className="text-sm font-semibold text-white transition hover:text-blue-400"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
