import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiActivity, FiHeart, FiShield, FiThermometer } from "react-icons/fi";
import { fetchServices } from "../redux/actions/serviceActions";
import Loader from "../components/common/Loader";

const iconMap = {
  heart: FiHeart,
  activity: FiActivity,
  shield: FiShield,
  default: FiThermometer,
};

export default function Services() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.services);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-ink">Hospital Services</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Departments and clinical care available at CarePulse.
        </p>
      </div>

      {loading ? (
        <Loader label="Loading services..." />
      ) : items.length === 0 ? (
        <div className="card p-10 text-center text-sm text-ink-muted">
          Services will appear here once the backend is running and seeded.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => {
            const Icon = iconMap[service.icon] || iconMap.default;
            return (
              <article key={service._id || service.title} className="card p-6 hover:border-brand/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-ink">{service.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}