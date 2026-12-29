import UsersListClient from "@/components/dashboardComponents/UsersListClient";
import { getUsersList } from "@/lib/api/users";


const AdminUsersList = async () => {
  const data = await getUsersList();
  const users = data?.users || [];

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Users Management</h1>
        <p className="text-sm text-default-500 mt-1">
          Manage all registered users of HireLoop.
        </p>
      </div>

      <UsersListClient users={users} />
    </div>
  );
};

export default AdminUsersList;