function StatCard({ title, value, change }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      {/* Hover Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

      <div className="relative z-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          {title}
        </p>

        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900">
          {value}
        </h2>

        <p className="mt-2 text-xs font-medium text-gray-500">
          {change}
        </p>

        <div className="mt-5 h-1 w-16 rounded-full bg-yellow-400 transition-all duration-500 group-hover:w-28"></div>
      </div>
    </div>
  );
}

export default StatCard;