import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="CarePulse"
                className="h-13 w-12 rounded-md object-contain"
                />
              <span className="text-lg font-bold tracking-tight text-ink">
                CarePulse
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              Simple, reliable appointment scheduling and medical report sharing for patients and doctors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-ink">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="transition-colors hover:text-ink">
                  Book an Appointment
                </Link>
              </li>
              <li>
                <Link to="/my-appointments" className="transition-colors hover:text-ink">
                  My Appointments
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link to="/login" className="transition-colors hover:text-ink">
                  Log in
                </Link>
              </li>
              <li>
                <Link to="/signup" className="transition-colors hover:text-ink">
                  Sign up
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition-colors hover:text-ink">
                  Patient Dashboard
                </Link>
              </li>
              <li>
                <Link to="/profile" className="transition-colors hover:text-ink">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-ink">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-ink">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row">
          <p>© {year} CarePulse. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-ink">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-ink">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}