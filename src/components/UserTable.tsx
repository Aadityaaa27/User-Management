import { Link } from "react-router-dom";
import type { User } from "../types/user";

interface UserTableProps {
  users: User[];
  onDelete: (user: User) => void;
}

const UserTable = ({
  users,
  onDelete,
}: UserTableProps) => {
  return (
    <div className="hidden overflow-hidden rounded-xl border bg-white shadow-sm md:block">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr className="border-b">
              <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                Name
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                Email
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                Phone
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b last:border-b-0 hover:bg-gray-50"
              >
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">
                    {user.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    @{user.username ?? "unknown"}
                  </p>
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.email}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.phone}
                </td>

                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Link
                      to={`/users/${user.id}`}
                      className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                    >
                      View
                    </Link>

                    <Link
                      to={`/users/${user.id}/edit`}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => onDelete(user)}
                      className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;