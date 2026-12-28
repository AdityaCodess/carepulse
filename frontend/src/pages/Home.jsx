import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiChevronDown,
  FiClock,
  FiFileText,
  FiCalendar,
  FiCheckCircle,
} from "react-icons/fi";

const specialties = [
  { name: "General Medicine", desc: "Routine check-ups, fever, preventive care, and chronic conditions." },
  { name: "Cardiology", desc: "Heart health evaluations, ECG reviews, and blood pressure management." },
  { name: "Dermatology", desc: "Skin, hair, and allergy consultations with photo/report support." },
  { name: "Pediatrics", desc: "Child wellness visits, immunizations, and developmental guidance." },
  { name: "Orthopedics", desc: "Joint pain, sports injuries, fractures, and mobility care." },
  { name: "Neurology", desc: "Headaches, migraines, nerve care, and specialist diagnostics." },
];

const steps = [
  {
    num: "01",
    title: "Create your account",
    desc: "Sign up with your phone number, email OTP, or Google in under a minute.",
    icon: FiCheckCircle,
  },
  {
    num: "02",
    title: "Pick a doctor & slot",
    desc: "Choose the department you need and lock in a date and time that works.",
    icon: FiCalendar,
  },
  {
    num: "03",
    title: "Attach reports & visit",
    desc: "Upload PDFs or lab scans beforehand so your doctor walks in prepared.",
    icon: FiFileText,
  },
];

const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Sign in or create a patient account, open Book an Appointment, choose your specialist and preferred time slot, and submit the form.",
  },
  {
    q: "Can I attach previous lab reports?",
    a: "Yes. The booking form lets you upload PDF or image reports so your doctor can review them before your visit.",
  },
  {
    q: "How do I sign in with Email OTP or Google?",
    a: "On the login page, switch to the Email OTP tab to receive a 6-digit verification code via email, or use Google sign-in.",
  },
  {
    q: "Can I filter my past appointments by year?",
    a: "Yes. Open My Appointments and use the year dropdown at the top right to filter visits by year.",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="w-full overflow-x-clip">
      {/* Public Hero — clean, focused, no stat-box clutter */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center lg:px-10 lg:py-32">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Book doctor visits without the waiting-room hassle.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            Schedule appointments with specialists, upload lab reports ahead of time, and keep your visit history organized in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Link to="/signup" className="btn-primary group gap-2 px-7 py-3.5 text-sm">
              <span>Get started</span>
              <FiArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/services" className="btn-secondary px-7 py-3.5 text-sm">
              Browse services
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-ink-subtle"
          >
            <span className="flex items-center gap-2">
              <FiClock className="h-4 w-4 text-brand" />
              24/7 online scheduling
            </span>
            <span className="flex items-center gap-2">
              <FiFileText className="h-4 w-4 text-brand" />
              Secure report uploads
            </span>
            <span className="flex items-center gap-2">
              <FiCheckCircle className="h-4 w-4 text-brand" />
              Google &amp; Email OTP login
            </span>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-12 max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink">How it works</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Three straightforward steps from sign-up to consultation.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="border-t border-border pt-6"
              >
                <div className="flex items-center justify-between text-ink-subtle">
                  <span className="text-xs font-semibold tracking-wider tabular-nums">
                    {step.num}
                  </span>
                  <Icon className="h-4 w-4 text-brand" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Departments / Specialties */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink">Departments</h2>
              <p className="mt-2 text-sm text-ink-muted">
                Book directly with specialists across core clinics.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
            >
              <span>View all services</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((item) => (
              <Link
                key={item.name}
                to="/book-appointment"
                className="card group p-6 transition-all duration-150 hover:border-brand/50 hover:bg-canvas"
              >
                <h3 className="text-base font-semibold text-ink group-hover:text-brand">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              Quick answers about booking, lab reports, and signing in.
            </p>
          </div>
          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface lg:col-span-8">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left text-sm font-semibold text-ink transition-colors hover:bg-stone-50"
                  >
                    <span>{item.q}</span>
                    <FiChevronDown
                      className={`h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-ink-muted">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}