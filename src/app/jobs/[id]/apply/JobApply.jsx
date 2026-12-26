
"use client";

import { submitApplication } from "@/lib/actions/applications";
import { useState } from "react";

const JobApply = ({ job, applicant }) => {
  const [formData, setFormData] = useState({
    fullName: applicant?.name || "",
    email: applicant?.email || "",
    phone: "",
    resume: "",
    portfolio: "",
    experience: "",
    coverLetter: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    const applicationData = {
      ...formData,
      jobId: job?._id,
      jobTitle: job?.title,
      companyName: job?.companyName,
      applicantId: applicant?.id,
      status: "pending",
      appliedAt: new Date().toISOString(),
    };

    

    console.log(applicationData);

    const res = await submitApplication(applicationData);
    if(res.insertedId){
        alert("application submitted successfully")
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-[#252525] px-4 py-3 text-white outline-none focus:border-blue-500";

  return (
    <section className="min-h-screen bg-[#111] px-5 py-12 text-white">
      <div className="mx-auto max-w-xl">

        <div className="mb-7">
          <h1 className="text-xl font-bold">Apply for {job?.title}</h1>
          <p className="mt-2 text-blue-400">
            {job?.companyName} · {job?.city}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-[#1b1b1b] p-6"
        >
          <div>
            <label className="mb-2 block text-sm">Full Name *</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className={inputStyle}
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={inputStyle}
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className={inputStyle}
              placeholder="+880 1XXXXXXXXX"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Resume / CV Link *</label>
            <input
              type="url"
              name="resume"
              value={formData.resume}
              onChange={handleChange}
              required
              className={inputStyle}
              placeholder="https://drive.google.com/..."
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Portfolio Link</label>
            <input
              type="url"
              name="portfolio"
              value={formData.portfolio}
              onChange={handleChange}
              className={inputStyle}
              placeholder="https://yourportfolio.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Experience Level *</label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              required
              className={inputStyle}
            >
              <option value="">Select experience</option>
              <option value="Fresher">Fresher</option>
              <option value="Less than 1 year">Less than 1 year</option>
              <option value="1-3 years">1-3 years</option>
              <option value="3-5 years">3-5 years</option>
              <option value="5+ years">5+ years</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm">Cover Letter *</label>
            <textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              required
              rows={5}
              className={`${inputStyle} resize-none`}
              placeholder="Why are you suitable for this job?"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700"
          >
            Submit Application →
          </button>
        </form>
      </div>
    </section>
  );
};

export default JobApply;
