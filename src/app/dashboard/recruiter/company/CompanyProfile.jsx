"use client";

import { useState } from "react";
import {
  Building2,
  Plus,
  Pencil,
  X,
  MapPin,
  Globe,
  Users,
  UploadCloud,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { createCompany } from "@/lib/actions/companies";
import toast from "react-hot-toast";

const initialForm = {
  companyName: "",
  industry: "Technology",
  website: "",
  location: "",
  employeeCount: "1-10",
  description: "",
};

// Status Badge
const StatusBadge = ({ status }) => {
  const styles = {
    pending: "bg-warning/10 text-warning",
    approved: "bg-success/10 text-success",
    rejected: "bg-danger/10 text-danger",
  };

  const icons = {
    pending: Clock,
    approved: CheckCircle2,
    rejected: XCircle,
  };

  const Icon = icons[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${styles[status] || styles.pending}`}
    >
      <Icon size={14} />
      {status || "pending"}
    </span>
  );
};

const CompanyProfile = ({ recruiter , recruiterCompany}) => {
  console.log(recruiter);
  const [company, setCompany] = useState(recruiterCompany);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Open Register / Edit
  const openForm = (edit = false) => {
    setForm(
      edit
        ? {
            companyName: company.companyName,
            industry: company.industry,
            website: company.website,
            location: company.location,
            employeeCount: company.employeeCount,
            description: company.description,
          }
        : initialForm,
    );

    setPreview(edit ? company.logo : "");
    setLogo(null);
    setError("");
    setShowForm(true);
  };

  // Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Image Selection
  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type))
      return setError("Only PNG and JPG allowed.");

    if (file.size > 5 * 1024 * 1024)
      return setError("Maximum image size is 5MB.");

    setLogo(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  // ImgBB Upload
  const uploadImage = async () => {
    if (!logo) return company?.logo || "";

    const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!key) throw new Error("ImgBB API key missing.");

    const data = new FormData();
    data.append("image", logo);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
      method: "POST",
      body: data,
    });

    const result = await res.json();

    if (!res.ok || !result.success) throw new Error("Image upload failed.");

    return result.data.display_url;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const imageUrl = await uploadImage();

    const newCompanyData = {
    ...form,
    logo: imageUrl,
    status: company && company.status ? company.status : "pending",
    recruiterId: recruiter?.id,
    recruiterName: recruiter?.name,
    recruiterEmail: recruiter?.email,
};

console.log("Company Data:", newCompanyData);

const payload = await createCompany(newCompanyData);

      setCompany(newCompanyData);
      setShowForm(false);
   

  
      if (payload.insertedId) {

        const savedCompany = {...company, _id : payload.insertedId}
        setCompany(savedCompany)
        toast.success("company profile created successfully");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!company._id && !showForm) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">My Company</h1>
        <div className="mt-6 flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-default-300 bg-content1 p-6 text-center">
          <Building2 size={48} className="mb-4 text-primary" />
          <h2 className="text-xl font-semibold">No Company Registered</h2>
          <p className="mt-2 text-sm text-default-500">
            Register your company to start hiring on HireLoop.
          </p>
          <button
            onClick={() => openForm()}
            className="mt-5 flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-white"
          >
            <Plus size={18} /> Register Company
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold">My Company</h1>
        <p className="mt-1 text-sm text-default-500">
          Manage your company information.
        </p>
      </div>

      {/* Company Profile */}
      {company && !showForm && (
        <div className="overflow-hidden rounded-xl border border-default-200 bg-content1">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-default-200 p-6">
            <div className="flex items-center gap-4">
              <div className="flex size-16 items-center justify-center overflow-hidden rounded-xl bg-default-100">
                {company.logo ? (
                  <img
                    src={company.logo}
                    alt="Logo"
                    className="size-full object-contain"
                  />
                ) : (
                  <Building2 size={30} />
                )}
              </div>
              <div>
                <h2 className="text-xl font-bold">{company.companyName}</h2>
                <p className="my-2 text-sm text-default-500">
                  {company.industry}
                </p>
                <StatusBadge status={company.status} />
              </div>
            </div>

            <button
              onClick={() => openForm(true)}
              className="flex items-center gap-2 rounded-lg border border-default-200 px-4 py-2 hover:bg-default-100"
            >
              <Pencil size={16} /> Edit
            </button>
          </div>

          <div className="grid gap-6 p-6 sm:grid-cols-2">
            {[
              [Globe, "Website", company.website || "Not provided"],
              [MapPin, "Location", company.location],
              [Users, "Employees", company.employeeCount],
              [Building2, "Industry", company.industry],
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Icon size={19} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-default-400">{label}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-default-200 p-6">
            <h3 className="mb-2 font-semibold">About Company</h3>
            <p className="text-sm leading-7 text-default-500">
              {company.description}
            </p>
          </div>

          {company.status === "pending" && (
            <div className="m-6 mt-0 rounded-lg bg-warning/10 p-4 text-sm text-warning">
              <Clock size={17} className="mr-2 inline" />
              Your company is waiting for Admin approval.
            </div>
          )}

          {company.status === "rejected" && (
            <div className="m-6 mt-0 rounded-lg bg-danger/10 p-4 text-sm text-danger">
              Your company registration was rejected. Please update your
              information.
            </div>
          )}
        </div>
      )}

      {/* Register / Edit Form */}
      {showForm && (
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-default-200 bg-content1">
          <div className="flex items-center justify-between border-b border-default-200 p-5">
            <div>
              <h2 className="text-xl font-bold">
                {company ? "Edit Company" : "Register Company"}
              </h2>
              <p className="mt-1 text-sm text-default-500">
                Provide your company information.
              </p>
            </div>
            <button onClick={() => setShowForm(false)}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                ["companyName", "Company Name", "e.g. Acme Corp", "text"],
                ["website", "Website URL", "https://company.com", "url"],
                ["location", "Location", "City, Country", "text"],
              ].map(([name, label, placeholder, type]) => (
                <div key={name} className="space-y-2">
                  <label className="text-sm font-medium">{label} *</label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    required={name !== "website"}
                    className="h-12 w-full rounded-lg border border-default-200 bg-default-100 px-4 text-sm outline-none focus:border-primary"
                  />
                </div>
              ))}

              <div className="space-y-2">
                <label className="text-sm font-medium">Industry *</label>
                <select
                  name="industry"
                  value={form.industry}
                  onChange={handleChange}
                  className="h-12 w-full rounded-lg border border-default-200 bg-default-100 px-4 text-sm"
                >
                  {[
                    "Technology",
                    "Software",
                    "Finance",
                    "Healthcare",
                    "Education",
                    "Marketing",
                    "E-commerce",
                    "Other",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Employee Count *</label>
                <select
                  name="employeeCount"
                  value={form.employeeCount}
                  onChange={handleChange}
                  className="h-12 w-full rounded-lg border border-default-200 bg-default-100 px-4 text-sm"
                >
                  {[
                    "1-10",
                    "11-50",
                    "51-200",
                    "201-500",
                    "501-1000",
                    "1000+",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              {/* Logo */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Company Logo</label>
                <label className="flex h-12 cursor-pointer items-center gap-3">
                  <div className="flex size-12 items-center justify-center overflow-hidden rounded-lg border border-dashed border-default-300">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Preview"
                        className="size-full object-contain"
                      />
                    ) : (
                      <UploadCloud size={20} />
                    )}
                  </div>
                  <span className="text-xs text-default-500">
                    Upload PNG / JPG (Max 5MB)
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Short Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                required
                placeholder="Tell us about your company..."
                className="w-full resize-none rounded-lg border border-default-200 bg-default-100 p-4 text-sm outline-none focus:border-primary"
              />
            </div>

            {error && <p className="text-sm text-danger">{error}</p>}

            <div className="flex justify-end gap-3 border-t border-default-200 pt-5">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-default-200 px-5 py-2.5 text-sm"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : company
                    ? "Update Company"
                    : "Register Company"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CompanyProfile;
