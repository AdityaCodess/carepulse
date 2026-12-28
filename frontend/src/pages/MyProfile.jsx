import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiCamera, FiSave, FiTrash2, FiUser } from "react-icons/fi";
import api from "../services/api";
import { logoutUser, showToast, updateProfile } from "../redux/actions/authActions";


export default function MyProfile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: "",
    contactNumber: "",
    age: "",
    gender: "",
    bloodGroup: "",
    address: "",
    emergencyContact: "",
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        contactNumber: user.contactNumber || "",
        age: user.personalDetails?.age || "",
        gender: user.personalDetails?.gender || "",
        bloodGroup: user.personalDetails?.bloodGroup || "",
        address: user.personalDetails?.address || "",
        emergencyContact: user.personalDetails?.emergencyContact || "",
      });
      setPreview(user.profilePicture || "");
    }
  }, [user]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });
      if (avatarFile) {
        formData.append("profilePicture", avatarFile);
      }

      const res = await dispatch(updateProfile(formData));
      if (res?.ok !== false) {
        navigate("/dashboard");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
  setDeleting(true);
  try {
    await api.delete("/auth/account");
    dispatch(logoutUser());
    dispatch(showToast("success", "Your account has been deleted."));
    navigate("/");
  } catch (err) {
    dispatch(
      showToast(
        "error",
        err.response?.data?.message || "Failed to delete account."
      )
    );
  } finally {
    setDeleting(false);
  }
};
  return (
    <section className="mx-auto max-w-3xl px-6 py-12 lg:px-10">
      <div className="mb-8 border-b border-border pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-ink">My Profile</h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          Keep your personal and medical details up to date for faster check-ins.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-6 p-6 sm:p-8">
        {/* Avatar Upload */}
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-brand-soft text-brand">
            {preview ? (
              <img
                src={preview}
                alt={form.name || "Profile"}
                className="h-full w-full object-cover"
              />
            ) : (
              <FiUser className="h-8 w-8" />
            )}
          </div>
          <div>
            <label className="btn-secondary inline-flex cursor-pointer items-center gap-2 text-xs">
              <FiCamera className="h-4 w-4" />
              <span>Upload Photo</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            <p className="mt-1.5 text-xs text-ink-subtle">
              JPG, PNG, or WEBP. Max 5 MB.
            </p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Phone Number
            </label>
            <input
              type="tel"
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Age
            </label>
            <input
              type="number"
              name="age"
              min="1"
              max="120"
              value={form.age}
              onChange={handleChange}
              placeholder="25"
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Gender
            </label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Blood Group
            </label>
            <select
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              <option value="">Select blood group</option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Emergency Contact
            </label>
            <input
              type="tel"
              name="emergencyContact"
              value={form.emergencyContact}
              onChange={handleChange}
              placeholder="+91 98765 00000"
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-ink">
              Address
            </label>
            <textarea
              name="address"
              rows={3}
              value={form.address}
              onChange={handleChange}
              placeholder="Street address, city, state"
              className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving || loading}
            className="btn-primary gap-2"
          >
            <FiSave className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Save & Continue"}</span>
          </button>
        </div>
      </form>

      {/* Danger Zone */}
      <div className="mt-8 rounded-xl border border-rose-200 bg-rose-50/50 p-6">
        <h2 className="text-base font-semibold text-rose-800">Delete Account</h2>
        <p className="mt-1 text-sm text-rose-700/80">
          Permanently remove your account and all associated appointments. This action cannot be undone.
        </p>

        {!confirmDelete ? (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-white px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100"
          >
            <FiTrash2 className="h-4 w-4" />
            <span>Delete Account</span>
          </button>
        ) : (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={deleting}
              onClick={handleDeleteAccount}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Yes, permanently delete"}
            </button>
            <button
              type="button"
              disabled={deleting}
              onClick={() => setConfirmDelete(false)}
              className="rounded-lg border border-border bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </section>
  );
}