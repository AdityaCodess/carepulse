import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiCalendar, FiClock, FiFileText, FiArrowRight, FiUser } from "react-icons/fi";
import { fetchAppointments } from "../redux/actions/appointmentActions";
import AppointmentCard from "../components/appointments/AppointmentCard";
import Loader from "../components/common/Loader";

export default function PatientDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, loading } = useSelector((state) => state.appointments);

  useEffect(() => {
    dispatch(fetchAppointments("all"));
  }, [dispatch]);

  const upcomingCount = items.filter((a) => a.status === "Confirmed" || a.status === "Pending").length;
  const completedCount = items.filter((a) => a.status === "Completed").length;
  const reportsCount = items.filter((a) => Boolean(a.reportUrl)).length;
  const recentAppointments = items.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-6 py-12 lg:px-10">
      {/* Greeting */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Welcome back, {user?.name?.split(" ")[0] || "Patient"}
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Here is a summary of your upcoming visits and medical records.
          </p>
        </div>
        <Link to="/book-appointment" className="btn-primary gap-2 self-start sm:self-auto">
          <span>Book an Appointment</span>
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-muted">Upcoming Visits</span>
            <FiCalendar className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-3 text-3xl font-bold text-ink tabular-nums">{upcomingCount}</p>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-muted">Completed Visits</span>
            <FiClock className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-3 text-3xl font-bold text-ink tabular-nums">{completedCount}</p>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-muted">Reports Uploaded</span>
            <FiFileText className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-3 text-3xl font-bold text-ink tabular-nums">{reportsCount}</p>
        </div>
      </div>

      {/* Recent Appointments */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink">Recent Appointments</h2>
          <Link to="/my-appointments" className="text-sm font-medium text-brand hover:underline">
            View all
          </Link>
        </div>

        {loading ? (
          <Loader label="Loading your visits..." />
        ) : recentAppointments.length === 0 ? (
          <div className="card flex flex-col items-center justify-center p-10 text-center">
            <p className="text-sm text-ink-muted">You have not booked any appointments yet.</p>
            <Link to="/book-appointment" className="btn-secondary mt-4">
              Schedule your first visit
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recentAppointments.map((appt) => (
              <AppointmentCard key={appt._id || appt.id} appointment={appt} />
            ))}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          to="/book-appointment"
          className="card flex items-center gap-3 p-5 hover:border-brand/40"
        >
          <FiCalendar className="h-5 w-5 text-brand" />
          <span className="text-sm font-medium text-ink">Book an Appointment</span>
        </Link>
        <Link
          to="/my-appointments"
          className="card flex items-center gap-3 p-5 hover:border-brand/40"
        >
          <FiClock className="h-5 w-5 text-brand" />
          <span className="text-sm font-medium text-ink">My Appointments</span>
        </Link>
        <Link
          to="/profile"
          className="card flex items-center gap-3 p-5 hover:border-brand/40"
        >
          <FiUser className="h-5 w-5 text-brand" />
          <span className="text-sm font-medium text-ink">Update Profile</span>
        </Link>
      </section>
    </div>
  );
}