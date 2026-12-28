import { Link } from "react-router-dom";
import { FiArrowLeft, FiFileText } from "react-icons/fi";

export default function Terms() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-14 lg:px-10">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
      >
        <FiArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </Link>

      <div className="border-b border-border pb-6">
        <div className="flex items-center gap-2.5 text-brand">
          <FiFileText className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">Legal</span>
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-ink-subtle">Last updated: December 2026</p>
      </div>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-ink-muted">
        <div>
          <h2 className="text-base font-semibold text-ink">1. Platform Purpose</h2>
          <p className="mt-2">
            CarePulse is an online appointment scheduling and medical report-sharing platform connecting patients and doctors. It is not a substitute for emergency medical care—in a medical emergency, contact local emergency services immediately.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-ink">2. Accounts &amp; Responsibilities</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>You agree to provide accurate contact and personal information when registering and booking visits.</li>
            <li>You are responsible for maintaining the confidentiality of your login credentials and session tokens.</li>
            <li>Doctor accounts are restricted to authorized medical staff and may not be used by unauthorized individuals.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-ink">3. Appointments &amp; Uploads</h2>
          <p className="mt-2">
            Appointment slots are subject to clinician availability and may be marked as Pending, Confirmed, Completed, or Cancelled by the doctor. Only upload valid, relevant medical files (JPG, PNG, WEBP, or PDF up to 5 MB).
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-ink">4. Changes to These Terms</h2>
          <p className="mt-2">
            We may update these Terms &amp; Conditions from time to time as CarePulse evolves. Continued use of the platform after updates constitutes acceptance of the revised terms.
          </p>
        </div>
      </div>
    </section>
  );
}