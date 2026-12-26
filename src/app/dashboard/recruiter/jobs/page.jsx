import { getCompanyJobs } from "@/lib/api/jobs";
import React from "react";
import { Table } from "@heroui/react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

const RecruiterJobs = async () => {
  const company = await getLoggedInRecruiterCompany()

  const jobs = await getCompanyJobs(company._id);

  return (
    <div className="w-full space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">All Jobs</h2>
          <p className="text-sm text-default-500">
            Manage and monitor all your job postings.
          </p>
        </div>

        <p className="text-sm text-default-500">
          Total Jobs:
          <span className="ml-1 font-semibold text-foreground">
            {jobs?.length || 0}
          </span>
        </p>
      </div>

      {/* Table Container */}
      <div className="rounded-xl border border-default-200 bg-content1 p-3 shadow-sm md:p-5">
        {jobs?.length > 0 ? (
          <Table className="w-full">
            <Table.ScrollContainer>
              <Table.Content aria-label="Recruiter jobs table">
            
                <Table.Header className="bg-default-100">
                  <Table.Column
                    isRowHeader
                    className="px-4 py-3 text-xs font-semibold uppercase text-default-600"
                  >
                    Job Title
                  </Table.Column>

                  <Table.Column className="px-4 py-3 text-xs font-semibold uppercase text-default-600">
                    Category
                  </Table.Column>

                  <Table.Column className="px-4 py-3 text-xs font-semibold uppercase text-default-600">
                    Type
                  </Table.Column>

                  <Table.Column className="px-4 py-3 text-xs font-semibold uppercase text-default-600">
                    Salary
                  </Table.Column>

                  <Table.Column className="px-4 py-3 text-center text-xs font-semibold uppercase text-default-600">
                    Actions
                  </Table.Column>
                </Table.Header>

                {/* Table Body */}
                <Table.Body>
                  {jobs.map((job) => (
                    <Table.Row
                      key={job._id}
                      className="border-b border-default-100 transition-colors hover:bg-default-50"
                    >
                      {/* Job Title */}
                      <Table.Cell className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-semibold text-foreground">
                            {job.title}
                          </span>
                          <span className="text-xs text-default-400">
                            {job.city}
                          </span>
                        </div>
                      </Table.Cell>

                      {/* Category */}
                      <Table.Cell className="px-4 py-4">
                        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          {job.category}
                        </span>
                      </Table.Cell>

                      {/* Type */}
                      <Table.Cell className="px-4 py-4">
                        <span className="text-sm text-default-600">
                          {job.type}
                        </span>
                      </Table.Cell>

                      {/* Salary */}
                      <Table.Cell className="px-4 py-4">
                        <span className="text-sm font-medium text-foreground whitespace-nowrap">
                          ${Number(job.minSalary).toLocaleString()}
                          {" - "}${Number(job.maxSalary).toLocaleString()}
                        </span>
                      </Table.Cell>

                      {/* Actions */}
                      <Table.Cell className="px-4 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {/* View */}
                          <button
                            type="button"
                            title="View Job"
                            className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary transition hover:bg-primary hover:text-white"
                          >
                            <Eye size={16} />
                          </button>

                          {/* Edit */}
                          <button
                            type="button"
                            title="Edit Job"
                            className="flex size-8 items-center justify-center rounded-lg bg-warning/10 text-warning transition hover:bg-warning hover:text-white"
                          >
                            <Pencil size={16} />
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            title="Delete Job"
                            className="flex size-8 items-center justify-center rounded-lg bg-danger/10 text-danger transition hover:bg-danger hover:text-white"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-3 rounded-full bg-default-100 p-4">
              <Eye size={28} className="text-default-400" />
            </div>

            <h3 className="text-lg font-semibold">No Jobs Found</h3>

            <p className="mt-1 text-sm text-default-500">
              You havent posted any jobs yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterJobs;
