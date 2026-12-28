import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiMenu, FiX } from "react-icons/fi";

export default function Header({ onToggleSidebar }) {
  const user = useSelector((state) => state.auth.user);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors duration-150 ${
      isActive ? "font-semibold text-brand" : "text-ink-muted hover:text-ink"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
      isActive
        ? "bg-brand-soft font-medium text-brand"
        : "text-ink-muted hover:bg-stone-50 hover:text-ink"
    }`;

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Left: Sidebar trigger + Logo + Desktop Nav */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            {user && (
              <button
                onClick={onToggleSidebar}
                aria-label="Open patient menu"
                className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-stone-100 hover:text-ink"
              >
                <FiMenu className="h-5 w-5" />
              </button>
            )}
            <Link to="/" onClick={closeMobile} className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="CarePulse"
                className="h-13 w-12 rounded-md object-contain"
                />
              <span className="text-lg font-bold tracking-tight text-ink">
                CarePulse
              </span>
            </Link>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {user?.role === "doctor" ? (
              <>
                <NavLink to="/doctor/dashboard" className={navLinkClass}>
                  Appointments
                </NavLink>
                <NavLink to="/doctor/patients" className={navLinkClass}>
                  My Patients
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
                <NavLink to="/services" className={navLinkClass}>
                  Services
                </NavLink>
                {user ? (
                  <>
                    <NavLink to="/dashboard" className={navLinkClass}>
                      Dashboard
                    </NavLink>
                    <NavLink to="/book-appointment" className={navLinkClass}>
                      Book Appointment
                    </NavLink>
                    <NavLink to="/my-appointments" className={navLinkClass}>
                      My Appointments
                    </NavLink>
                  </>
                ) : (
                  <NavLink to="/book-appointment" className={navLinkClass}>
                    Book Appointment
                  </NavLink>
                )}
              </>
            )}
          </nav>
        </div>

        {/* Right: Auth buttons (desktop) + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-4 md:flex">
            {user ? (
              <Link
                to={user.role === "doctor" ? "/doctor/dashboard" : "/profile"}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-stone-50"
              >
                <span className="max-w-[120px] truncate">{user.name}</span>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  Log in
                </Link>
                <Link to="/signup" className="btn-primary py-2">
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-stone-100 hover:text-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <FiX className="h-5 w-5" />
            ) : (
              <FiMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <nav className="border-t border-border bg-surface px-4 pb-5 pt-3 md:hidden">
          <div className="space-y-1">
            {user?.role === "doctor" ? (
              <>
                <NavLink
                  to="/doctor/dashboard"
                  onClick={closeMobile}
                  className={mobileLinkClass}
                >
                  Appointments
                </NavLink>
                <NavLink
                  to="/doctor/patients"
                  onClick={closeMobile}
                  className={mobileLinkClass}
                >
                  My Patients
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/" end onClick={closeMobile} className={mobileLinkClass}>
                  Home
                </NavLink>
                <NavLink
                  to="/services"
                  onClick={closeMobile}
                  className={mobileLinkClass}
                >
                  Services
                </NavLink>
                {user ? (
                  <>
                    <NavLink
                      to="/dashboard"
                      onClick={closeMobile}
                      className={mobileLinkClass}
                    >
                      Dashboard
                    </NavLink>
                    <NavLink
                      to="/book-appointment"
                      onClick={closeMobile}
                      className={mobileLinkClass}
                    >
                      Book Appointment
                    </NavLink>
                    <NavLink
                      to="/my-appointments"
                      onClick={closeMobile}
                      className={mobileLinkClass}
                    >
                      My Appointments
                    </NavLink>
                    <NavLink
                      to="/profile"
                      onClick={closeMobile}
                      className={mobileLinkClass}
                    >
                      My Profile
                    </NavLink>
                  </>
                ) : (
                  <NavLink
                    to="/book-appointment"
                    onClick={closeMobile}
                    className={mobileLinkClass}
                  >
                    Book Appointment
                  </NavLink>
                )}
              </>
            )}
          </div>

          {!user && (
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              <Link to="/login" onClick={closeMobile} className="btn-secondary w-full">
                Log in
              </Link>
              <Link to="/signup" onClick={closeMobile} className="btn-primary w-full">
                Sign up
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}