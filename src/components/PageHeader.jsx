function PageHeader({ title, description }) {
  return (
  //  return (
  <div className="mb-10 select-none">
    <div className="inline-flex items-center rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-700">
      Get Me Cab
    </div>

    <h1 className="mt-4 bg-gradient-to-r from-gray-900 via-gray-800 to-yellow-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
      {title}
    </h1>

    <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-500">
      {description}
    </p>

    <div className="mt-5 flex items-center gap-2">
      <div className="h-1.5 w-16 rounded-full bg-yellow-400"></div>

      <div className="h-1.5 w-6 rounded-full bg-yellow-200"></div>
    </div>
  </div>
);
}

export default PageHeader;