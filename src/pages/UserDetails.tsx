import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getUserById } from "../services/userService";
import type { User } from "../types/user";

const UserDetails = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const routeUpdatedUser = (location.state as { updatedUser?: User } | null)?.updatedUser;

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError("");

      if (!id) {
        setError("Invalid user ID.");
        return;
      }

      const data = await getUserById(Number(id));

      setUser(data);
    } catch (error) {
      console.error("Failed to fetch user:", error);

      setError(
        "Unable to load user details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedUpdatedUser = window.sessionStorage.getItem("lastUpdatedUser");

    if (storedUpdatedUser) {
      try {
        const parsedUser = JSON.parse(storedUpdatedUser) as User;
        setUser(parsedUser);
        window.sessionStorage.removeItem("lastUpdatedUser");
        setError("");
        setLoading(false);
        return;
      } catch {
        window.sessionStorage.removeItem("lastUpdatedUser");
      }
    }

    if (routeUpdatedUser) {
      setUser(routeUpdatedUser);
      setError("");
      setLoading(false);
      return;
    }

    fetchUser();
  }, [id, routeUpdatedUser]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchUser}
      />
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <p className="text-gray-500">
          User not found.
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back Button */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          ← Back to Users
        </Link>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            User Details
          </h1>

          <p className="mt-2 text-gray-500">
            Complete information about this user.
          </p>
        </div>

        {/* User Card */}
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

          {/* Profile Header */}
          <div className="border-b bg-gray-50 px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {user.name}
                </h2>

                <p className="mt-1 text-gray-500">
                  @{user.username ?? "unknown"}
                </p>
              </div>

              <Link
                to={`/users/${user.id}/edit`}
                className="inline-flex w-fit rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Edit User
              </Link>
            </div>
          </div>

          {/* Basic Information */}
          <div className="border-b px-6 py-6 sm:px-8">
            <h3 className="mb-5 text-lg font-semibold text-gray-900">
              Basic Information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Email
                </p>

                <p className="mt-1 wrap-break-word text-gray-900">
                  {user.email}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Phone
                </p>

                <p className="mt-1 text-gray-900">
                  {user.phone}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Website
                </p>

                <p className="mt-1 wrap-break-word text-gray-900">
                  {user.website}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  User ID
                </p>

                <p className="mt-1 text-gray-900">
                  {user.id}
                </p>
              </div>

            </div>
          </div>

          {/* Address */}
          <div className="border-b px-6 py-6 sm:px-8">
            <h3 className="mb-5 text-lg font-semibold text-gray-900">
              Address
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Street
                </p>

                <p className="mt-1 text-gray-900">
                  {user.address.street}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Suite
                </p>

                <p className="mt-1 text-gray-900">
                  {user.address.suite}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  City
                </p>

                <p className="mt-1 text-gray-900">
                  {user.address.city}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Zipcode
                </p>

                <p className="mt-1 text-gray-900">
                  {user.address.zipcode}
                </p>
              </div>

            </div>
          </div>

          {/* Company */}
          <div className="px-6 py-6 sm:px-8">
            <h3 className="mb-5 text-lg font-semibold text-gray-900">
              Company
            </h3>

            <div className="space-y-4">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Company Name
                </p>

                <p className="mt-1 text-gray-900">
                  {user.company.name}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Catch Phrase
                </p>

                <p className="mt-1 text-gray-900">
                  {user.company.catchPhrase}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Business
                </p>

                <p className="mt-1 text-gray-900">
                  {user.company.bs}
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default UserDetails;