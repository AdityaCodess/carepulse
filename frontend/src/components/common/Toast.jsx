import { useDispatch, useSelector } from "react-redux";
import { FiCheckCircle, FiAlertCircle, FiX } from "react-icons/fi";

export default function Toast() {
  const toast = useSelector((state) => state.auth.toast);
  const dispatch = useDispatch();

  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-ink shadow-sm"
    >
      {isSuccess ? (
        <FiCheckCircle className="h-4 w-4 shrink-0 text-emerald-700" />
      ) : (
        <FiAlertCircle className="h-4 w-4 shrink-0 text-rose-700" />
      )}
      <span>{toast.message}</span>
      <button
        onClick={() => dispatch({ type: "CLEAR_TOAST" })}
        className="ml-2 text-ink-subtle hover:text-ink"
        aria-label="Dismiss notification"
      >
        <FiX className="h-4 w-4" />
      </button>
    </div>
  );
}