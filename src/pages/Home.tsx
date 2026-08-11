import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useLocation } from "react-router-dom";

import UserCard from "../components/UserCard";
import UserTable from "../components/UserTable";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import ConfirmModal from "../components/ConfirmModal";
import Toast from "../components/Toast";

import {
  deleteUser,
  getUsers,
} from "../services/userService";

import type { User } from "../types/user";

const Home = () => {
  const location = useLocation();
  const routeUpdatedUser = location.state?.updatedUser as User | undefined;
  const routeCreatedUser = location.state?.createdUser as User | undefined;

  // Store all users
  const [users, setUsers] = useState<User[]>([]);

  // Loading state for fetching users
  const [loading, setLoading] =
    useState<boolean>(true);

  // API error state
  const [error, setError] =
    useState<string>("");

  // User selected for deletion
  const [selectedUser, setSelectedUser] =
    useState<User | null>(null);

  // Loading state while deleting
  const [isDeleting, setIsDeleting] =
    useState<boolean>(false);

  // Toast notification state
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Fetch users from API
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getUsers();

      setUsers(data);
    } catch (error) {
      console.error(
        "Failed to fetch users:",
        error
      );

      setError(
        "Unable to load users. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch users when component loads
  useEffect(() => {
    const mergeUser = (incomingUser: User) => {
      setUsers((prevUsers) => {
        const exists = prevUsers.some((user) => user.id === incomingUser.id);

        if (exists) {
          return prevUsers.map((user) =>
            user.id === incomingUser.id ? incomingUser : user
          );
        }

        return [incomingUser, ...prevUsers];
      });
    };

    const getPendingUser = () => {
      const storedUpdatedUser = window.sessionStorage.getItem(
        "lastUpdatedUser"
      );

      if (storedUpdatedUser) {
        try {
          const parsedUser = JSON.parse(
            storedUpdatedUser
          ) as User;
          window.sessionStorage.removeItem(
            "lastUpdatedUser"
          );
          return parsedUser;
        } catch {
          window.sessionStorage.removeItem(
            "lastUpdatedUser"
          );
        }
      }

      const storedCreatedUser = window.sessionStorage.getItem(
        "lastCreatedUser"
      );

      if (storedCreatedUser) {
        try {
          const parsedUser = JSON.parse(
            storedCreatedUser
          ) as User;
          window.sessionStorage.removeItem(
            "lastCreatedUser"
          );
          return parsedUser;
        } catch {
          window.sessionStorage.removeItem(
            "lastCreatedUser"
          );
        }
      }

      if (routeUpdatedUser) {
        return routeUpdatedUser;
      }

      if (routeCreatedUser) {
        return routeCreatedUser;
      }

      return null;
    };

    const pendingUser = getPendingUser();

    const loadUsers = async () => {
      await fetchUsers();

      if (pendingUser) {
        mergeUser(pendingUser);
        setError("");
      }
    };

    loadUsers();
  }, [fetchUsers, routeCreatedUser, routeUpdatedUser]);

  // Open delete confirmation modal
  const handleDeleteClick = (user: User) => {
    setSelectedUser(user);
  };

  // Close delete confirmation modal
  const handleCancelDelete = () => {
    if (isDeleting) {
      return;
    }

    setSelectedUser(null);
  };

  // Delete selected user
  const handleConfirmDelete = async () => {
    if (!selectedUser) {
      return;
    }

    try {
      setIsDeleting(true);

      // Send DELETE request to API
      await deleteUser(selectedUser.id);

      // Remove deleted user from local state
      setUsers((prevUsers) =>
        prevUsers.filter(
          (user) =>
            user.id !== selectedUser.id
        )
      );

      // Close confirmation modal
      setSelectedUser(null);

      // Show success notification
      setToast({
        message:
          "User deleted successfully!",
        type: "success",
      });
    } catch (error) {
      console.error(
        "Failed to delete user:",
        error
      );

      // Show error notification
      setToast({
        message:
          "Failed to delete user.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // Loading state
  if (loading) {
    return <Loader />;
  }

  // Error state
  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchUsers}
      />
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Users
          </h1>

          <p className="mt-2 text-gray-500">
            Manage all users from one place.
          </p>
        </div>

        {/* Users */}
        {users.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800">
              No users found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              There are currently no users
              to display.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <UserTable
              users={users}
              onDelete={handleDeleteClick}
            />

            {/* Mobile Cards */}
            <div className="space-y-4">
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onDelete={handleDeleteClick}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={selectedUser !== null}
        userName={
          selectedUser?.name ?? ""
        }
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToast(null)
          }
        />
      )}
    </main>
  );
};

export default Home;