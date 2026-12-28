import { Link } from "react-router-dom";
import { FiArrowLeft, FiShield } from "react-icons/fi";

export default function PrivacyPolicy() {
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
          <FiShield className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">Legal</span>
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-ink-subtle">Last updated: December 2026</p>
      </div>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-ink-muted">
        <div>
          <h2 className="text-base font-semibold text-ink">1. Information We Collect</h2>
          <p className="mt-2">
            When you create an account or book a consultation on CarePulse, we collect details such as your full name, email address, phone number, personal health profile (age, gender, blood group, emergency contact), appointment preferences, and any medical reports (PDF or image files) you choose to upload.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-ink">2. How We Use Your Information</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>To schedule, confirm, and manage appointments between patients and doctors.</li>
            <li>To allow your assigned doctor to review uploaded medical reports ahead of your visit.</li>
            <li>To send one-time verification codes (OTP) and essential account notifications.</li>
            <li>To support authentication through email/password, Email OTP, or Google OAuth.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-ink">3. Data Storage &amp; Security</h2>
          <p className="mt-2">
            Account passwords are hashed using bcrypt before storage, and protected API routes require a valid JSON Web Token (JWT) session. Role-based access control ensures patients and doctors only access permitted views. We do not sell or rent your personal information to third parties.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-ink">4. Your Choices</h2>
          <p className="mt-2">
            You can view and update your personal details anytime from your{" "}
            <Link to="/profile" className="font-medium text-brand hover:underline">
              My Profile
            </Link>{" "}
            page. For account deletion or data inquiries, contact the CarePulse clinic administrator.
          </p>
        </div>
      </div>
    </section>
  );
}