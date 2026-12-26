
import { getJobs } from "@/lib/api/jobs";
import JobListingContainer from "@/components/jobs/JobListingContainer";

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <section className="min-h-screen bg-[#111] px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <JobListingContainer jobs={jobs} />
      </div>
    </section>
  );
}
