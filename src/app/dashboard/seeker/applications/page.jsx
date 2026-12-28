
import { getApplicationsByApplicant } from '@/lib/api/applications';
import { getUserSession } from '@/lib/core/session';
import Link from 'next/link';
import { redirect } from 'next/navigation';

const ApplicationsPage = async () => {
  const user = await getUserSession();
  if(!user){
    redirect('/auth/signin')
  }
  const applications = await getApplicationsByApplicant(user.id);

  const statusStyle = {
    pending: 'bg-amber-50 text-amber-600',
    reviewed: 'bg-blue-50 text-blue-600',
    accepted: 'bg-green-50 text-green-600',
    rejected: 'bg-red-50 text-red-600',
  };

  return (
    <main className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Applications
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Track and manage your submitted job applications.
          </p>
        </div>

        <div className="rounded-xl border bg-white px-5 py-3 dark:border-gray-700 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Total Applications</p>
          <h2 className="text-2xl font-bold">{applications.length}</h2>
        </div>
      </div>

      {/* Applications */}
      {applications.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center dark:border-gray-700">
          <h2 className="text-lg font-semibold">No Applications Yet</h2>
          <p className="mt-2 text-sm text-gray-500">
            You have not applied for any jobs yet.
          </p>
          <Link
            href="/dashboard/seeker/jobs"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Explore Jobs
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-white dark:border-gray-700 dark:bg-gray-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 dark:bg-gray-800">
                <tr>
                  <th className="px-5 py-4 font-medium">Job Position</th>
                  <th className="px-5 py-4 font-medium">Experience</th>
                  <th className="px-5 py-4 font-medium">Applied Date</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">Details</th>
                </tr>
              </thead>

              <tbody className="divide-y dark:divide-gray-700">
                {applications.map((application) => (
                  <tr key={application._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/60">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {application.jobTitle}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Application ID: {application._id}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {application.experience}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-300">
                      {new Date(application.appliedAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                          statusStyle[application.status] ||
                          'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/dashboard/seeker/applications/${application._id}`}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
};

export default ApplicationsPage;

