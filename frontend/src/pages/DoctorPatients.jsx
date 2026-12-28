import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { FiFileText, FiMail, FiPhone, FiSearch } from "react-icons/fi";
import api from "../services/api";
import { showToast } from "../redux/actions/authActions";
import Loader from "../components/common/Loader";

export default function DoctorPatients() {
  const dispatch = useDispatch();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const loadPatients = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/appointments");
        const map = new Map();

        data.forEach((appt) => {
          const p = appt.patientId;
          if (!p?._id) return;
          if (!map.has(p._id)) {
            map.set(p._id, {
              ...p,
              visits: 0,
              lastVisit: appt.appointmentDate,
              reports: [],
            });
          }
          const entry = map.get(p._id);
          entry.visits += 1;
          if (new Date(appt.appointmentDate) > new Date(entry.lastVisit)) {
            entry.lastVisit = appt.appointmentDate;
          }
          if (appt.reportUrl) {
            entry.reports.push({
              url: appt.reportUrl,
              date: appt.appointmentDate,
            });
          }
        });

        setPatients(Array.from(map.values()));
      } catch (err) {
        dispatch(
          showToast(
            "error",
            err.response?.data?.message || "Failed to load patients."
          )
        );
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, [dispatch]);

  const filtered = patients.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name?.toLowerCase().includes(q) ||
      p.email?.toLowerCase().includes(q) ||
      p.contactNumber?.toLowerCase().includes(q)
    );
  });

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
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            My Patients
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Directory of patients with visit history and uploaded reports.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>
      </div>

      {loading ? (
        <Loader label="Loading patients..." />
      ) : filtered.length === 0 ? (
        <div className="card p-10 text-center text-sm text-ink-muted">
          No patients match your search.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((patient) => (
            <article key={patient._id} className="card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-ink">
                      {patient.name}
                    </h2>
                    <p className="mt-0.5 text-xs text-ink-subtle tabular-nums">
                      {patient.visits} {patient.visits === 1 ? "visit" : "visits"} · Last:{" "}
                      {formatDate(patient.lastVisit)}
                    </p>
                  </div>
                  {patient.personalDetails?.bloodGroup && (
                    <span className="rounded-md border border-border bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
                      {patient.personalDetails.bloodGroup}
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-2 text-sm text-ink-muted">
                  <p className="flex items-center gap-2 truncate">
                    <FiMail className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
                    <span className="truncate">{patient.email}</span>
                  </p>
                  {patient.contactNumber && (
                    <p className="flex items-center gap-2">
                      <FiPhone className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
                      <span>{patient.contactNumber}</span>
                    </p>
                  )}
                </div>
              </div>

              {patient.reports.length > 0 && (
                <div className="mt-4 border-t border-border pt-3">
                  <p className="mb-1.5 text-xs font-medium text-ink-subtle">
                    Uploaded Reports ({patient.reports.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {patient.reports.map((rep, idx) => (
                      <a
                        key={`${rep.url}-${idx}`}
                        href={rep.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-brand hover:bg-brand-soft"
                      >
                        <FiFileText className="h-3 w-3" />
                        <span>Report {idx + 1}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}