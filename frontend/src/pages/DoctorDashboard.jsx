import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import api from "../services/api";
import { logoutUser, showToast } from "../redux/actions/authActions";
import Loader from "../components/common/Loader";

const STATUS_OPTIONS = ["Pending", "Confirmed", "Completed", "Cancelled"];

const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Completed: "bg-stone-100 text-stone-700 border-stone-200",
  Cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function DoctorDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/appointments");
      setAppointments(data);
    } catch (err) {
      dispatch(
        showToast(
          "error",
          err.response?.data?.message || "Failed to load appointments."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    try {
      const { data } = await api.patch(`/appointments/${id}/status`, { status });
      setAppointments((prev) =>
        prev.map((a) => (a._id === id ? { ...a, status: data.status } : a))
      );
      dispatch(showToast("success", `Appointment marked as ${status}.`));
    } catch (err) {
      dispatch(
        showToast(
          "error",
          err.response?.data?.message || "Could not update status."
        )
      );
    } finally {
      setUpdatingId(null);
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

  const filtered =
    filter === "All"
      ? appointments
      : appointments.filter((a) => a.status === filter);

  const confirmedCount = appointments.filter((a) => a.status === "Confirmed").length;
  const completedCount = appointments.filter((a) => a.status === "Completed").length;
  const uniquePatients = new Set(
    appointments.map((a) => a.patientId?._id || a.patientId)
  ).size;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return Number.isNaN(d.getTime())
      ? dateStr
      : d.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
  };

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-6 py-10 lg:px-10">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Doctor Dashboard
        </h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          Welcome back, {user?.name || "Doctor"}. Manage upcoming consultations and update visit statuses.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <div className="flex items-center justify-between text-sm text-ink-muted">
            <span>Total Appointments</span>
            <FiCalendar className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-3 text-3xl font-bold text-ink tabular-nums">
            {appointments.length}
          </p>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between text-sm text-ink-muted">
            <span>Confirmed</span>
            <FiClock className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-3 text-3xl font-bold text-ink tabular-nums">
            {confirmedCount}
          </p>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between text-sm text-ink-muted">
            <span>Completed</span>
            <FiCheckCircle className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-3 text-3xl font-bold text-ink tabular-nums">
            {completedCount}
          </p>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between text-sm text-ink-muted">
            <span>Unique Patients</span>
            <FiUsers className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-3 text-3xl font-bold text-ink tabular-nums">
            {uniquePatients}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {["All", ...STATUS_OPTIONS].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              filter === tab
                ? "border-brand bg-brand text-white"
                : "border-border bg-surface text-ink-muted hover:bg-stone-50 hover:text-ink"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Queue Table */}
      {loading ? (
        <Loader label="Loading patient queue..." />
      ) : filtered.length === 0 ? (
        <div className="card p-10 text-center text-sm text-ink-muted">
          No appointments found for this filter.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-canvas text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              <tr>
                <th className="px-5 py-3.5">Patient</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Date &amp; Slot</th>
                <th className="px-5 py-3.5">Report</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((appt) => (
                <tr key={appt._id} className="hover:bg-stone-50/60">
                  <td className="px-5 py-4">
                    <p className="font-medium text-ink">
                      {appt.patientId?.name || "Unknown Patient"}
                    </p>
                    <p className="text-xs text-ink-subtle">
                      {appt.patientId?.email || ""}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-ink-muted">
                    <p>{appt.doctorType}</p>
                    {appt.comments && (
                      <p className="mt-0.5 max-w-xs truncate text-xs text-ink-subtle">
                        {appt.comments}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-ink-muted tabular-nums">
                    <p>{formatDate(appt.appointmentDate)}</p>
                    <p className="text-xs text-ink-subtle">{appt.timeSlot}</p>
                  </td>
                  <td className="px-5 py-4">
                    {appt.reportUrl ? (
                      <a
                        href={appt.reportUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline"
                      >
                        <FiFileText className="h-3.5 w-3.5" />
                        View
                      </a>
                    ) : (
                      <span className="text-xs text-ink-subtle">None</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={appt.status}
                      disabled={updatingId === appt._id}
                      onChange={(e) =>
                        handleStatusChange(appt._id, e.target.value)
                      }
                      className={`rounded-full border px-3 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-brand/20 ${
                        statusStyles[appt.status] || statusStyles.Pending
                      }`}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Danger Zone */}
      <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-6">
        <h2 className="text-base font-semibold text-rose-800">Delete Account</h2>
        <p className="mt-1 text-sm text-rose-700/80">
          Permanently remove your doctor account and all associated appointments. This action cannot be undone.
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