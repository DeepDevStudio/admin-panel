function SEO() {
  const seoPages = [
    {
      page: "Delhi to Agra Cab",
      keyword: "Delhi to Agra Cab",
      status: "Indexed",
    },
    {
      page: "Delhi to Jaipur Cab",
      keyword: "Delhi to Jaipur Taxi",
      status: "Indexed",
    },
    {
      page: "Delhi to Chandigarh Cab",
      keyword: "Delhi Chandigarh Cab",
      status: "Pending",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            SEO Management
          </h1>

          <p className="mt-2 text-gray-600">
            Manage city pages, keywords and metadata
          </p>
        </div>

        <button className="rounded-lg bg-yellow-400 px-5 py-2 font-semibold text-black">
          + Add SEO Page
        </button>
      </div>

      {/* SEO Summary */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Total SEO Pages
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            320
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Indexed Pages
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            287
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Pending Pages
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            33
          </h2>
        </div>
      </div>

      {/* SEO Table */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">
          SEO Pages
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-4 text-left">
                  Page
                </th>

                <th className="p-4 text-left">
                  Keyword
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-left">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {seoPages.map((page) => (
                <tr
                  key={page.page}
                  className="border-b hover:bg-slate-50"
                >
                  <td className="p-4">
                    {page.page}
                  </td>

                  <td className="p-4">
                    {page.keyword}
                  </td>

                  <td className="p-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                      {page.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button className="rounded-lg bg-black px-4 py-2 text-sm text-white">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SEO;