export default function YearFilterDropdown({ value, onChange, years }) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="year-filter" className="text-sm text-ink-muted">
        Filter by year
      </label>
      <select
        id="year-filter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="all">All Years</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  );
}