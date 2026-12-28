import { FiCalendar, FiClock, FiFileText, FiUser } from "react-icons/fi";

const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Completed: "bg-stone-100 text-stone-700 border-stone-200",
  Cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function AppointmentCard({ appointment }) {
  const dateObj = new Date(appointment.appointmentDate);
  const formattedDate = Number.isNaN(dateObj.getTime())
    ? appointment.appointmentDate
    : dateObj.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

  const badgeClass =
    statusStyles[appointment.status] || statusStyles.Pending;

  return (
    <article className="card flex flex-col justify-between p-5 hover:border-brand/40">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-ink">
              {appointment.doctorType}
            </h3>
            {appointment.doctorId?.name && (
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-muted">
                <FiUser className="h-3.5 w-3.5" />
                <span>{appointment.doctorId.name}</span>
              </p>
            )}
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
          >
            {appointment.status || "Confirmed"}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink-muted tabular-nums">
          <span className="flex items-center gap-1.5">
            <FiCalendar className="h-4 w-4 text-ink-subtle" />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1.5">
            <FiClock className="h-4 w-4 text-ink-subtle" />
            {appointment.timeSlot}
          </span>
        </div>

        {appointment.comments && (
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {appointment.comments}
          </p>
        )}
      </div>

      {appointment.reportUrl && (
        <a
          href={appointment.reportUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline"
        >
          <FiFileText className="h-3.5 w-3.5" />
          <span>View uploaded report</span>
        </a>
      )}
    </article>
  );
}