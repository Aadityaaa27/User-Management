import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-xl font-bold text-gray-900"
        >
          User Management
        </Link>

        <Link
          to="/users/create"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          + Add User
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;