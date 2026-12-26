
"use client";

import { useMemo, useState } from "react";
import JobCard from "./JobCard";
import JobSearchFilter from "./JobSearchFilter";

const initialFilters = {
  search: "",
  category: "",
  type: "",
  city: "",
  salary: "",
  sort: "latest",
};

const salaryRanges = {
  "20k – 40k": [20000, 40000],
  "40k – 60k": [40000, 60000],
  "60k – 100k": [60000, 100000],
  "100k – 150k": [100000, 150000],
  "150k+": [150000, Infinity],
};

export default function JobListingContainer({ jobs = [] }) {
  const [filters, setFilters] = useState(initialFilters);

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    if (filters.search.trim()) {
      const keyword = filters.search.toLowerCase();

      result = result.filter((job) =>
        [job.title, job.category, job.responsibilities]
          .some((value) =>
            value?.toLowerCase().includes(keyword)
          )
      );
    }

    if (filters.category) {
      result = result.filter(
        (job) => job.category === filters.category
      );
    }

    if (filters.type) {
      result = result.filter(
        (job) => job.type === filters.type
      );
    }

    if (filters.city) {
      result = result.filter(
        (job) => job.city === filters.city
      );
    }

    if (filters.salary && filters.salary !== "all") {
      const [min, max] = salaryRanges[filters.salary];

      result = result.filter((job) =>
        Number(job.maxSalary) >= min &&
        Number(job.minSalary) <= max
      );
    }

    result.sort((a, b) => {
      if (filters.sort === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (filters.sort === "low") {
        return Number(a.minSalary) - Number(b.minSalary);
      }

      if (filters.sort === "high") {
        return Number(b.maxSalary) - Number(a.maxSalary);
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return result;
  }, [jobs, filters]);

  return (
    <div className="space-y-8">
      <JobSearchFilter
        filters={filters}
        onFilterChange={setFilters}
        onClear={() => setFilters(initialFilters)}
      />

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">
          Available Jobs
        </h2>

        <p className="text-sm text-gray-400">
          {filteredJobs.length} Jobs Found
        </p>
      </div>

      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-700 p-12 text-center">
          <h3 className="text-lg font-semibold text-white">
            No Jobs Found
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            Try changing your search or filters.
          </p>
        </div>
      )}
    </div>
  );
}
