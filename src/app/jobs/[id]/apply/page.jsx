import { getJobById } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react';
import JobApply from './JobApply';


const ApplyJobs = async({params}) => {

    const user = await getUserSession()

    const {id} = await params;
    if(!user){
        redirect(`/auth/signin?redirect=/jobs/${id}/apply`)
    }

    if(user.role!== "seeker"){
        return(
            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4 text-sm text-yellow-400">
  <p className="font-semibold">Recruiter Account Detected!</p>
  <p className="mt-1 text-gray-300">
    Recruiters cannot apply for jobs. Please create a Job Seeker account to apply.
  </p>
  <Link
    href="/auth/signup"
    className="mt-3 inline-block font-semibold text-yellow-400 underline hover:text-yellow-300"
  >
    Create Job Seeker Account →
  </Link>
</div>
        )
    }


    const job = await getJobById(id)
    console.log("job data" ,job)

    return (
        <div>

            <h2>Apply for this job</h2>
            <JobApply job={job} applicant={user}></JobApply>
            
        </div>
    );
};

export default ApplyJobs;