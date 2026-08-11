import api from "./api";
import type {
  User,
  UserFormData,
} from "../types/user";

// Fetch all users
export const getUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>("/users");

  return response.data;
};

// Fetch a single user by ID
export const getUserById = async (
  id: number
): Promise<User> => {
  const response = await api.get<User>(
    `/users/${id}`
  );

  return response.data;
};

// Create a new user
export const createUser = async (
  userData: UserFormData
): Promise<User> => {
  const response = await api.post<User>(
    "/users",
    userData
  );

  return response.data;
};

// Update an existing user
export const updateUser = async (
  id: number,
  userData: UserFormData
): Promise<User> => {
  const response = await api.put<User>(
    `/users/${id}`,
    userData
  );

  return response.data;
};

// Delete a user
export const deleteUser = async (
  id: number
): Promise<void> => {
  await api.delete(`/users/${id}`);
};