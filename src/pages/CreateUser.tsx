import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";
import Toast from "../components/Toast";
import { createUser } from "../services/userService";
import type { UserFormData } from "../types/user";

const CreateUser = () => {
  const navigate = useNavigate();

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleCreateUser = async (
    data: UserFormData
  ) => {
    try {
      const createdUser = await createUser(data);

      window.sessionStorage.setItem(
        "lastCreatedUser",
        JSON.stringify(createdUser)
      );

      setToast({
        message: "User created successfully!",
        type: "success",
      });

      setTimeout(() => {
        navigate("/", {
          replace: true,
          state: {
            createdUser,
          },
        });
      }, 800);
    } catch (error) {
      console.error("Failed to create user:", error);

      setToast({
        message: "Failed to create user.",
        type: "error",
      });

      throw error;
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={handleCancel}
          className="mb-5 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          ← Back to Users
        </button>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Create User
          </h1>

          <p className="mt-2 text-gray-500">
            Add a new user to the application.
          </p>
        </div>

        <UserForm
          submitLabel="Create User"
          loadingLabel="Creating..."
          onSubmit={handleCreateUser}
          onCancel={handleCancel}
        />
      </div>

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

export default CreateUser;