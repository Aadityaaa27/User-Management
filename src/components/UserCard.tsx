import { Link } from "react-router-dom";
import type { User } from "../types/user";

interface UserCardProps {
  user: User;
  onDelete: (user: User) => void;
}

const UserCard = ({
  user,
  onDelete,
}: UserCardProps) => {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm md:hidden">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {user.name}
        </h3>

        <p className="text-sm text-gray-500">
          @{user.username ?? "unknown"}
        </p>
      </div>

      <div className="space-y-2 text-sm">
        <p>
          <span className="font-medium text-gray-700">
            Email:
          </span>{" "}
          <span className="wrap-break-word text-gray-600">
            {user.email}
          </span>
        </p>

        <p>
          <span className="font-medium text-gray-700">
            Phone:
          </span>{" "}
          <span className="text-gray-600">
            {user.phone}
          </span>
        </p>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <Link
          to={`/users/${user.id}`}
          className="rounded-lg bg-gray-100 px-2 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-200"
        >
          View
        </Link>

        <Link
          to={`/users/${user.id}/edit`}
          className="rounded-lg bg-blue-50 px-2 py-2 text-center text-sm font-medium text-blue-600 hover:bg-blue-100"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(user)}
          className="rounded-lg bg-red-50 px-2 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;