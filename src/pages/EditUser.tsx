import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import UserForm from "../components/UserForm";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Toast from "../components/Toast";

import {
  getUserById,
  updateUser,
} from "../services/userService";

import type {
  User,
  UserFormData,
} from "../types/user";

const EditUser = () => {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [error, setError] =
    useState<string>("");

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Fetch user details
  const fetchUser = async () => {
    try {
      setLoading(true);
      setError("");

      if (!id) {
        setError("Invalid user ID.");
        return;
      }

      const data = await getUserById(
        Number(id)
      );

      setUser(data);
    } catch (error) {
      console.error(
        "Failed to fetch user:",
        error
      );

      setError(
        "Unable to load user information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  // Update user
  const handleUpdateUser = async (
    data: UserFormData
  ) => {
    try {
      if (!id) {
        throw new Error(
          "Invalid user ID."
        );
      }

      const updatedUser =
        await updateUser(
          Number(id),
          data
        );

      window.sessionStorage.setItem(
        "lastUpdatedUser",
        JSON.stringify(updatedUser)
      );

      setToast({
        message:
          "User updated successfully!",
        type: "success",
      });

      setTimeout(() => {
        navigate("/", {
          replace: true,
          state: {
            updatedUser,
          },
        });
      }, 800);
    } catch (error) {
      console.error(
        "Failed to update user:",
        error
      );

      setToast({
        message:
          "Failed to update user.",
        type: "error",
      });

      throw error;
    }
  };

  // Cancel editing
  const handleCancel = () => {
    navigate("/");
  };

  // Loading
  if (loading) {
    return <Loader />;
  }

  // Error
  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchUser}
      />
    );
  }

  // User not found
  if (!user) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-xl border bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            User not found
          </h2>

          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Back to Users
          </button>
        </div>
      </main>
    );
  }

  const initialData: UserFormData = {
    name: user.name,
    email: user.email,
    phone: user.phone,
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back button */}
        <button
          onClick={handleCancel}
          className="mb-6 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          ← Back to Users
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Edit User
          </h1>

          <p className="mt-2 text-gray-500">
            Update the user's information.
          </p>
        </div>

        {/* Form */}
        <UserForm
          initialData={initialData}
          submitLabel="Update User"
          loadingLabel="Updating..."
          onSubmit={handleUpdateUser}
          onCancel={handleCancel}
        />
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
};

export default EditUser;