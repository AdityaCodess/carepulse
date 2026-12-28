import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../components/forms/InputField";
import { createAppointment } from "../redux/actions/appointmentActions";

const DOCTOR_TYPES = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Pediatrician",
  "Neurologist",
  "Orthopedic",
];

const TIME_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
];

export default function BookAppointment() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.appointments);

  const [form, setForm] = useState({
    doctorType: DOCTOR_TYPES[0],
    appointmentDate: "",
    timeSlot: TIME_SLOTS[0],
    comments: "",
  });
  const [report, setReport] = useState(null);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.appointmentDate) {
      setErrors({ appointmentDate: "Please select an appointment date." });
      return;
    }
    setErrors({});

    const formData = new FormData();
    formData.append("doctorType", form.doctorType);
    formData.append("appointmentDate", form.appointmentDate);
    formData.append("timeSlot", form.timeSlot);
    formData.append("comments", form.comments);
    if (report) formData.append("report", report);

    const ok = await dispatch(createAppointment(formData));
    if (ok) navigate("/my-appointments");
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-ink">Book an Appointment</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Choose a specialist, pick a convenient slot, and attach any relevant medical reports.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8">
        <div className="space-y-1.5">
          <label htmlFor="doctor-type" className="block text-sm font-medium text-ink">
            Type of Doctor
          </label>
          <select
            id="doctor-type"
            value={form.doctorType}
            onChange={(e) => setForm({ ...form, doctorType: e.target.value })}
            className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          >
            {DOCTOR_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <InputField
          id="appointment-date"
          label="Appointment Date"
          type="date"
          value={form.appointmentDate}
          onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
          error={errors.appointmentDate}
          required
        />

        <div className="space-y-1.5">
          <span className="block text-sm font-medium text-ink">Preferred Time Slot</span>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setForm({ ...form, timeSlot: slot })}
                className={`rounded-lg border px-3 py-2 text-xs font-medium tabular-nums transition-colors ${
                  form.timeSlot === slot
                    ? "border-brand bg-brand-soft text-brand"
                    : "border-border bg-surface text-ink-muted hover:border-stone-300"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="comments" className="block text-sm font-medium text-ink">
            Additional Comments
          </label>
          <textarea
            id="comments"
            rows={3}
            value={form.comments}
            onChange={(e) => setForm({ ...form, comments: e.target.value })}
            placeholder="Describe your symptoms or reason for visiting..."
            className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="report-upload" className="block text-sm font-medium text-ink">
            Upload Reports (PDF / Image)
          </label>
          <input
            id="report-upload"
            type="file"
            accept=".pdf,image/*"
            onChange={(e) => setReport(e.target.files?.[0] || null)}
            className="w-full rounded-lg border border-dashed border-border bg-canvas px-3.5 py-3 text-sm text-ink-muted file:mr-4 file:rounded-md file:border-0 file:bg-brand-soft file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-brand hover:file:bg-stone-200"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Submitting..." : "Confirm Appointment"}
        </button>
      </form>
    </section>
  );
}