import { useEffect, useState, type FormEvent } from "react";
import type { UserFormData } from "../types/user";

interface UserFormProps {
  initialData?: UserFormData;
  submitLabel: string;
  loadingLabel: string;
  onSubmit: (data: UserFormData) => Promise<void>;
  onCancel: () => void;
}

const UserForm = ({
  initialData = {
    name: "",
    email: "",
    phone: "",
  },
  submitLabel,
  loadingLabel,
  onSubmit,
  onCancel,
}: UserFormProps) => {
  const normalizedInitialData: UserFormData = {
    name: initialData?.name ?? "",
    email: initialData?.email ?? "",
    phone: initialData?.phone ?? "",
  };

  const [formData, setFormData] =
    useState<UserFormData>(() => ({
      ...normalizedInitialData,
    }));

  const [errors, setErrors] = useState<
    Partial<Record<keyof UserFormData, string>>
  >({});

  const [isSubmitting, setIsSubmitting] =
    useState<boolean>(false);

  useEffect(() => {
    setFormData((prev) => {
      if (
        prev.name === normalizedInitialData.name &&
        prev.email === normalizedInitialData.email &&
        prev.phone === normalizedInitialData.phone
      ) {
        return prev;
      }

      return {
        name: normalizedInitialData.name,
        email: normalizedInitialData.email,
        phone: normalizedInitialData.phone,
      };
    });

    setErrors({});
  }, [
    normalizedInitialData.name,
    normalizedInitialData.email,
    normalizedInitialData.phone,
  ]);

  const handleChange = (
    field: keyof UserFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<
      Record<keyof UserFormData, string>
    > = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);

      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border bg-white p-6 shadow-sm"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Name
        </label>

        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) =>
            handleChange("name", e.target.value)
          }
          placeholder="Enter user name"
          className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 ${
            errors.name
              ? "border-red-400 focus:ring-red-200"
              : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
          }`}
        />

        {errors.name && (
          <p className="mt-1 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Email
        </label>

        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) =>
            handleChange("email", e.target.value)
          }
          placeholder="Enter email address"
          className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 ${
            errors.email
              ? "border-red-400 focus:ring-red-200"
              : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
          }`}
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Phone
        </label>

        <input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) =>
            handleChange("phone", e.target.value)
          }
          placeholder="Enter phone number"
          className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 ${
            errors.phone
              ? "border-red-400 focus:ring-red-200"
              : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
          }`}
        />

        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? loadingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default UserForm;