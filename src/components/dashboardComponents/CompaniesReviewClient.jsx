
"use client";

import React, { useMemo, useState } from "react";
import {
    Search,
    Building2,
    MapPin,
    Users,
    Check,
    X,
    Globe,
    CalendarDays,
    Clock,
} from "lucide-react";
import { updateCompany } from "@/lib/actions/companies";

const CompaniesReviewClient = ({ companies = [] }) => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [companyList, setCompanyList] = useState(companies);

    const filteredCompanies = useMemo(() => {
        return companyList.filter((company) => {
            const keyword = search.toLowerCase();

            const matchesSearch =
                company.companyName?.toLowerCase().includes(keyword) ||
                company.recruiterName?.toLowerCase().includes(keyword) ||
                company.recruiterEmail?.toLowerCase().includes(keyword) ||
                company.industry?.toLowerCase().includes(keyword);

            const matchesStatus =
                filter === "all" ||
                company.status?.toLowerCase() === filter;

            return matchesSearch && matchesStatus;
        });
    }, [companyList, search, filter]);

    const counts = {
        all: companyList.length,
        pending: companyList.filter(c => c.status === "pending").length,
        approved: companyList.filter(c => c.status === "approved").length,
        rejected: companyList.filter(c => c.status === "rejected").length,
    };

    // Approve Company
// Approve Company
const handleApprove = async (id) => {
    if (!window.confirm("Are you sure you want to approve this company?")) return;

    try {
        const result = await updateCompany(id, { status: "approved" });


        console.log(result)
        if (result?.success === false || result?.error) {
            throw new Error(result.message || "Failed to approve company");
        }

        setCompanyList(prev =>
            prev.map(company =>
                company._id === id
                    ? { ...company, status: "approved" }
                    : company
            )
        );

    } catch (error) {
        console.error(error);
        alert("Failed to approve company!");
    }
};


// Reject Company
const handleReject = async (id) => {
    if (!window.confirm("Are you sure you want to reject this company?")) return;

    try {
        const result = await updateCompany(id, { status: "rejected" });

        if (result?.success === false || result?.error) {
            throw new Error(result.message || "Failed to reject company");
        }

        setCompanyList(prev =>
            prev.map(company =>
                company._id === id
                    ? { ...company, status: "rejected" }
                    : company
            )
        );

    } catch (error) {
        console.error(error);
        alert("Failed to reject company!");
    }
};


// Set Pending
const handlePending = async (id) => {
    if (!window.confirm("Are you sure you want to set this company as pending?")) return;

    try {
        const result = await updateCompany(id, { status: "pending" });

        if (result?.success === false || result?.error) {
            throw new Error(result.message || "Failed to update company");
        }

        setCompanyList(prev =>
            prev.map(company =>
                company._id === id
                    ? { ...company, status: "pending" }
                    : company
            )
        );

    } catch (error) {
        console.error(error);
        alert("Failed to update company status!");
    }
};

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const statusStyle = {
        pending: "bg-amber-500/10 text-amber-500",
        approved: "bg-emerald-500/10 text-emerald-500",
        rejected: "bg-red-500/10 text-red-500",
    };

    return (
        <div className="w-full min-w-0 space-y-5">

            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { label: "Total Companies", value: counts.all },
                    { label: "Pending", value: counts.pending },
                    { label: "Approved", value: counts.approved },
                    { label: "Rejected", value: counts.rejected },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="min-w-0 rounded-xl border border-default-200 bg-content1 p-4"
                    >
                        <p className="text-sm text-default-500">
                            {item.label}
                        </p>
                        <h2 className="text-2xl font-bold mt-2">
                            {item.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative w-full sm:max-w-md">
                    <Search
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-default-400"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search company, recruiter..."
                        className="w-full h-10 rounded-lg border border-default-200 bg-content1 pl-10 pr-3 text-sm outline-none focus:border-primary"
                    />
                </div>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="h-10 w-full sm:w-48 px-3 rounded-lg border border-default-200 bg-content1 text-sm outline-none"
                >
                    <option value="all">All Companies</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                </select>
            </div>

            {/* Companies Table */}
            <div className="w-full min-w-0 rounded-xl border border-default-200 bg-content1 overflow-hidden">

                <div className="p-4 border-b border-default-200 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                        <h2 className="font-semibold text-base sm:text-lg">
                            All Companies for Review
                        </h2>
                        <p className="text-xs text-default-500 mt-1">
                            {filteredCompanies.length} companies found
                        </p>
                    </div>
                    <Building2 size={21} className="text-default-400 shrink-0" />
                </div>

                <table className="w-full table-fixed text-left text-xs">

                    <colgroup>
                        <col className="w-[24%] 2xl:w-[17%]" />
                        <col className="w-[24%] 2xl:w-[18%]" />
                        <col className="w-[16%] 2xl:w-[11%]" />
                        <col className="hidden 2xl:table-column 2xl:w-[9%]" />
                        <col className="hidden 2xl:table-column 2xl:w-[9%]" />
                        <col className="w-[14%] 2xl:w-[10%]" />
                        <col className="hidden 2xl:table-column 2xl:w-[11%]" />
                        <col className="w-[22%] 2xl:w-[15%]" />
                    </colgroup>

                    <thead className="bg-default-100/70 text-default-500">
                        <tr>
                            <th className="p-2 sm:p-3 font-medium">Company</th>
                            <th className="p-2 sm:p-3 font-medium">Recruiter</th>
                            <th className="p-2 sm:p-3 font-medium">Industry</th>
                            <th className="p-2 sm:p-3 font-medium">Job Count</th>
                            <th className="hidden 2xl:table-cell p-3 font-medium">Location</th>
                            <th className="hidden 2xl:table-cell p-3 font-medium">Employees</th>
                            <th className="p-2 sm:p-3 font-medium">Status</th>
                            <th className="hidden 2xl:table-cell p-3 font-medium">Submitted</th>
                            <th className="p-2 sm:p-3 font-medium text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-default-200">
                        {filteredCompanies.map((company) => (
                            <tr
                                key={company._id}
                                className="hover:bg-default-100/40 transition-colors"
                            >
                                {/* Company */}
                                <td className="p-2 sm:p-3">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <div className="w-8 h-8 shrink-0 rounded-lg border border-default-200 bg-white flex items-center justify-center overflow-hidden">
                                            {company.logo ? (
                                                <img
                                                    src={company.logo}
                                                    alt={company.companyName}
                                                    className="w-full h-full object-contain p-1"
                                                />
                                            ) : (
                                                <Building2 size={16} className="text-gray-500" />
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-semibold truncate">
                                                {company.companyName}
                                            </p>
                                            <a
                                                href={company.website}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-[10px] text-primary hover:underline flex items-center gap-1"
                                            >
                                                <Globe size={10} />
                                                Website
                                            </a>
                                        </div>
                                    </div>
                                </td>

                                {/* Recruiter */}
                                <td className="p-2 sm:p-3 min-w-0">
                                    <p className="font-medium truncate">
                                        {company.recruiterName}
                                    </p>
                                    <p className="text-[10px] text-default-500 truncate">
                                        {company.recruiterEmail}
                                    </p>
                                </td>

                                {/* Industry */}
                                <td className="p-2 sm:p-3">
                                    <span className="block truncate">
                                        {company.industry}
                                    </span>
                                </td>
                                {/* job count*/}
                                <td className="p-2 sm:p-3">
                                    <span className="block truncate">
                                        {company.jobCount}
                                    </span>
                                </td>

                                {/* Location */}
                                <td className="hidden 2xl:table-cell p-3">
                                    <span className="flex items-center gap-1 truncate">
                                        <MapPin size={13} className="shrink-0 text-default-400" />
                                        {company.location}
                                    </span>
                                </td>

                                {/* Employees */}
                                <td className="hidden 2xl:table-cell p-3">
                                    <span className="flex items-center gap-1">
                                        <Users size={13} className="shrink-0 text-default-400" />
                                        {company.employeeCount}
                                    </span>
                                </td>

                                {/* Status */}
                                <td className="p-2 sm:p-3">
                                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium capitalize ${statusStyle[company.status] || "bg-default-100 text-default-500"}`}>
                                        <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                                        {company.status}
                                    </span>
                                </td>

                                {/* Submitted */}
                                <td className="hidden 2xl:table-cell p-3 text-default-500">
                                    <span className="flex items-center gap-1">
                                        <CalendarDays size={13} />
                                        {formatDate(company.createdAt)}
                                    </span>
                                </td>

                                {/* Actions */}
                                <td className="p-2 sm:p-3">
                                    <div className="flex flex-col sm:flex-row items-center justify-center gap-1">

                                        {company.status !== "approved" && (
                                            <button
                                                onClick={() => handleApprove(company._id)}
                                                className="w-full sm:w-auto flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-[10px] font-medium bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"
                                            >
                                                <Check size={12} />
                                                Approve
                                            </button>
                                        )}

                                        {company.status !== "rejected" && (
                                            <button
                                                onClick={() => handleReject(company._id)}
                                                className="w-full sm:w-auto flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-[10px] font-medium bg-red-500/10 text-red-500 hover:bg-red-500/20"
                                            >
                                                <X size={12} />
                                                Reject
                                            </button>
                                        )}

                                        {company.status !== "pending" && (
                                            <button
                                                onClick={() => handlePending(company._id)}
                                                className="w-full sm:w-auto flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-[10px] font-medium bg-amber-500/10 text-amber-500 hover:bg-amber-500/20"
                                            >
                                                <Clock size={12} />
                                                Pending
                                            </button>
                                        )}

                                    </div>
                                </td>
                            </tr>
                        ))}

                        {filteredCompanies.length === 0 && (
                            <tr>
                                <td colSpan={8} className="py-14 text-center">
                                    <Building2
                                        size={32}
                                        className="mx-auto text-default-400 mb-3"
                                    />
                                    <p className="font-medium text-sm">
                                        No companies found
                                    </p>
                                    <p className="text-xs text-default-500 mt-1">
                                        Try changing your search or filter.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CompaniesReviewClient;
