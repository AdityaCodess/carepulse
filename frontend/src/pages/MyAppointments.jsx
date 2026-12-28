import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAppointments, setYearFilter } from "../redux/actions/appointmentActions";
import AppointmentCard from "../components/appointments/AppointmentCard";
import YearFilterDropdown from "../components/appointments/YearFilterDropdown";
import Loader from "../components/common/Loader";

export default function MyAppointments() {
  const dispatch = useDispatch();
  const { items, loading, selectedYear } = useSelector((state) => state.appointments);

  useEffect(() => {
    dispatch(fetchAppointments(selectedYear));
  }, [dispatch, selectedYear]);

  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1, currentYear - 2];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-4xl text-ink">My Appointments</h1>
          <p className="mt-1 text-sm text-ink-muted">
            View your upcoming and past consultations.
          </p>
        </div>
        <YearFilterDropdown
          value={selectedYear}
          onChange={(year) => dispatch(setYearFilter(year))}
          years={years}
        />
      </div>

      {loading ? (
        <Loader label="Loading appointments..." />
      ) : items.length === 0 ? (
        <div className="card p-10 text-center text-sm text-ink-muted">
          No appointments found for the selected filter.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((appt) => (
            <AppointmentCard key={appt._id || appt.id} appointment={appt} />
          ))}
        </div>
      )}
    </section>
  );
}