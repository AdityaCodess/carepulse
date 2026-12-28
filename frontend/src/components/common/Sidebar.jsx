import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiX, FiUser, FiLogOut, FiCamera } from "react-icons/fi";
import { logoutUser, updateProfile } from "../../redux/actions/authActions";

export default function Sidebar({ isOpen, onClose }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!isOpen || !user) return null;

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("profilePicture", file);
    dispatch(updateProfile(formData));
  };

  const handlePatientClick = () => {
    navigate("/profile");
    onClose();
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    onClose();
    navigate("/login");
  };

  return (
    <div className="fixed inset-0 z-40 flex">
      <div
        className="fixed inset-0 bg-stone-900/20"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-50 flex w-72 flex-col border-r border-border bg-surface p-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            Patient Menu
          </span>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-md p-1 text-ink-muted hover:bg-stone-100 hover:text-ink"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center text-center">
          <div className="relative h-20 w-20">
            {user.profilePicture ? (
              <img
                src={user.profilePicture}
                alt={user.name}
                className="h-20 w-20 rounded-full border border-border object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-border bg-brand-soft text-xl font-semibold text-brand">
                {user.name?.charAt(0).toUpperCase() || "P"}
              </div>
            )}
            <label
              title="Upload profile picture"
              className="absolute bottom-0 right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink-muted transition-colors hover:text-brand"
            >
              <FiCamera className="h-3.5 w-3.5" />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
          </div>
          <h3 className="mt-3 text-base font-semibold text-ink">{user.name}</h3>
          <p className="text-xs text-ink-subtle">{user.email}</p>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          <button
            onClick={handlePatientClick}
            className="flex w-full items-center gap-3 rounded-lg bg-brand-soft px-3 py-2.5 text-sm font-medium text-brand transition-colors"
          >
            <FiUser className="h-4 w-4" />
            <span>Patient</span>
          </button>
        </nav>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-stone-50 hover:text-rose-700"
        >
          <FiLogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </aside>
    </div>
  );
}