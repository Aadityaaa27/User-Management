interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

const ErrorMessage = ({
  message,
  onRetry,
}: ErrorMessageProps) => {
  return (
    <div className="flex min-h-75 items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <div className="mb-3 text-3xl">⚠️</div>

        <h2 className="mb-2 text-lg font-semibold text-red-700">
          Something went wrong
        </h2>

        <p className="mb-5 text-sm text-red-600">
          {message}
        </p>

        <button
          onClick={onRetry}
          className="rounded-lg bg-red-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;