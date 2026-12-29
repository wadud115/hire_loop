
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { updateUsersRole } from "@/lib/actions/users";

const UsersListClient = ({ users = [] }) => {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loadingId, setLoadingId] = useState(null);
  const [confirmData, setConfirmData] = useState(null);

  const limit = 5;

  // Search
  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / limit);

  const currentUsers = filteredUsers.slice(
    (page - 1) * limit,
    page * limit
  );

  // Role Options
  const getRoleOptions = (role) => {
    if (role === "admin") {
      return ["seeker", "recruiter"];
    }

    if (role === "recruiter") {
      return ["seeker", "admin"];
    }

    return ["recruiter", "admin"];
  };

  // Open Confirmation
  const handleRoleChange = (user, newRole) => {
    setConfirmData({
      user,
      newRole,
    });
  };

  // Confirm Role Change
  const handleConfirm = async () => {
    if (!confirmData) return;

    const { user, newRole } = confirmData;
    const userId = user.id || user._id;

    try {
      setLoadingId(userId);

      await updateUsersRole(userId, newRole);

      setConfirmData(null);
      router.refresh();

    } catch (error) {
      alert(error.message || "Role update failed!");
    } finally {
      setLoadingId(null);
    }
  };

  // Date Format
  const getDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">All Users</h2>
          <p className="text-sm text-default-500">
            Total Users: {users.length}
          </p>
        </div>

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="border border-default-300 rounded-lg px-4 py-2 bg-transparent outline-none focus:border-blue-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-default-200">
        <table className="w-full text-sm text-left whitespace-nowrap">

          <thead className="bg-default-100">
            <tr>
              <th className="p-4">User Name</th>
              <th className="p-4">Email Address</th>
              <th className="p-4">Role</th>
              <th className="p-4">Join Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentUsers.map((user) => {
              const userId = user.id || user._id;
              const loading = loadingId === userId;

              return (
                <tr
                  key={userId}
                  className="border-t border-default-200 hover:bg-default-50"
                >
                  {/* User */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>

                      <span className="font-medium">
                        {user.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="p-4 text-default-500">
                    {user.email}
                  </td>

                  {/* Role */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : user.role === "recruiter"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="p-4 text-default-500">
                    {getDate(user.createdAt)}
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        user.banned
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      ● {user.banned ? "Suspended" : "Active"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    <div className="flex justify-end items-center gap-3 text-xs">

                      {loading ? (
                        <span className="text-default-500">
                          Updating...
                        </span>
                      ) : (
                        getRoleOptions(user.role).map((role) => (
                          <button
                            key={role}
                            disabled={!!loadingId}
                            onClick={() =>
                              handleRoleChange(user, role)
                            }
                            className={`hover:underline disabled:opacity-40 ${
                              role === "admin"
                                ? "text-purple-500"
                                : "text-blue-500"
                            }`}
                          >
                            Make {role.charAt(0).toUpperCase() + role.slice(1)}
                          </button>
                        ))
                      )}

                    </div>
                  </td>
                </tr>
              );
            })}

            {currentUsers.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="p-10 text-center text-default-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center text-sm flex-wrap gap-3">

        <p className="text-default-500">
          Showing{" "}
          {filteredUsers.length === 0
            ? 0
            : (page - 1) * limit + 1}
          {" "}to{" "}
          {Math.min(page * limit, filteredUsers.length)}
          {" "}of {filteredUsers.length} users
        </p>

        <div className="flex gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-2 border rounded-lg disabled:opacity-40"
          >
            Prev
          </button>

          <span className="px-3 py-2 bg-blue-600 text-white rounded-lg">
            {page}
          </span>

          <button
            disabled={page >= totalPages || totalPages === 0}
            onClick={() => setPage(page + 1)}
            className="px-3 py-2 border rounded-lg disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => {
            if (!loadingId) setConfirmData(null);
          }}
        >
          <div
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl border border-default-200"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xl mb-4">
              !
            </div>

            <h2 className="text-xl font-bold">
              Change User Role
            </h2>

            <p className="text-sm text-default-500 mt-3 leading-relaxed">
              Are you sure you want to make{" "}
              <strong className="text-default-900 dark:text-white">
                {confirmData.user.name}
              </strong>{" "}
              a{" "}
              <strong className="text-blue-600">
                {confirmData.newRole}
              </strong>
              ?
            </p>

            <div className="flex justify-end gap-3 mt-7">

              <button
                disabled={!!loadingId}
                onClick={() => setConfirmData(null)}
                className="px-4 py-2 rounded-lg border border-default-300 text-sm hover:bg-default-100 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                disabled={!!loadingId}
                onClick={handleConfirm}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm disabled:opacity-50"
              >
                {loadingId ? "Updating..." : "Confirm"}
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default UsersListClient;
