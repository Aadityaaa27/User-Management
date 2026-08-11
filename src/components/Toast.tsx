interface ToastProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

const Toast = ({
  message,
  type,
  onClose,
}: ToastProps) => {
  return (
    <div
      className={`fixed right-4 top-4 z-100 flex min-w-70 items-center justify-between gap-4 rounded-lg border px-4 py-3 shadow-lg ${
        type === "success"
          ? "border-green-200 bg-green-50 text-green-800"
          : "border-red-200 bg-red-50 text-red-800"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">
          {type === "success" ? "✓" : "!"}
        </span>

        <p className="text-sm font-medium">
          {message}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="text-lg opacity-60 hover:opacity-100"
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
};

export default Toast;