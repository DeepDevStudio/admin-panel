import PageHeader from "../components/PageHeader";
function Users() {
  const users = [
    {
      name: "Deepanshu",
      email: "deepanshu@getmecab.com",
      role: "Super Admin",
      status: "Active",
    },
    {
      name: "Rahul",
      email: "rahul@getmecab.com",
      role: "Operations",
      status: "Active",
    },
    {
      name: "Aman",
      email: "aman@getmecab.com",
      role: "Sales",
      status: "Active",
    },
    {
      name: "Vikas",
      email: "vikas@getmecab.com",
      role: "SEO",
      status: "Inactive",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <PageHeader
          title="Users"
          description="Manage staff accounts and permissions"
        />

        <button className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-500">
          + Add User
        </button>
      </div>

      {/* Summary */}
      <div className="mb-8 grid gap-6 md:grid-cols-3">
        {/* <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"> */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-sm text-gray-500">
            Total Users
          </p>

          {/* <h2 className="mt-3 text-3xl font-bold"> */}
          <h2 className="mt-3 text-3xl font-bold text-blue-600">
            {users.length}
          </h2>
        </div>

        {/* <div className="rounded-xl bg-white p-6 shadow-sm"> */}
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Active Users
          </p>

          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-600">
            {
              users.filter(
                (user) => user.status === "Active"
              ).length
            }
          </h2>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md"> */}
        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-sm text-gray-500">
            Roles
          </p>

          {/* <h2 className="mt-3 text-3xl font-bold"> */}
          <h2 className="mt-3 text-3xl font-bold text-purple-600">
            {
              new Set(
                users.map((user) => user.role)
              ).size
            }
          </h2>
        </div>
      </div>

      {/* User Table */}
      {/* <div className="rounded-xl bg-white p-6 shadow-sm"> */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl">
        <div className="overflow-x-auto">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Team Members
            </h2>

            <input
              type="text"
              placeholder="Search users..."
              className="rounded-xl border border-gray-300 px-4 py-2 focus:border-yellow-400 focus:outline-none"
            />
          </div>
          <table className="w-full">
            <thead>
              {/* <tr className="border-b bg-slate-50"> */}
              <tr className="border-b bg-gradient-to-r from-slate-50 to-yellow-50">
                <th className="p-4 text-left">
                  Name
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Role
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-left">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user.email}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="p-4 font-medium">
                      {user.name}
                    </td>

                    <td className="p-4">
                      {user.email}
                    </td>

                    <td className="p-4">
                      {user.role}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${user.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                          }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <button className="rounded-lg bg-black px-4 py-2 text-sm text-white">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="p-12 text-center"
                  >
                    <p className="text-lg font-semibold text-gray-700">
                      No users found
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Add a user to get started.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Users;