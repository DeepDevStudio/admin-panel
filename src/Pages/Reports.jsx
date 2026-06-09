import PageHeader from "../components/PageHeader";
import { useBookings } from "../context/BookingContext";

function Reports() {
  const { bookings } = useBookings();

  const totalRevenue = bookings.reduce(
    (total, booking) =>
      total +
      Number(
        booking.amount?.replace(/[^0-9]/g, "") || 0
      ),
    0
  );

  const totalProfit = bookings.reduce(
    (total, booking) =>
      total +
      Number(
        booking.profit?.replace(/[^0-9-]/g, "") || 0
      ),
    0
  );

  const pendingPayments = bookings
    .filter(
      (booking) =>
        booking.status === "Payment Pending"
    )
    .reduce(
      (total, booking) =>
        total +
        Number(
          booking.amount?.replace(/[^0-9]/g, "") || 0
        ),
      0
    );

  const completedTrips = bookings.filter(
    (booking) =>
      booking.status === "Trip Completed"
  ).length;

  return (
    <div>
      <PageHeader
        title="Reports"
        description="Revenue, profit and business reports"
      />

      <div className="mb-6 rounded-2xl border border-yellow-200 bg-yellow-50 p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Business Performance Overview
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Revenue, profitability and payment collection insights generated from booking activity.
        </p>
      </div>


      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
        {/* <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"> */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Revenue
          </p>

          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-600">
            ₹{totalRevenue.toLocaleString()}
          </h2>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"> */}
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-gray-500">
            Profit
          </p>

          {/* <h2 className="mt-2 text-3xl font-bold"> */}
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            ₹{totalProfit.toLocaleString()}
          </h2>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"> */}
        <div className="rounded-2xl border border-orange-100 bg-orange-50 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-gray-500">
            Pending Payments
          </p>

          {/* <h2 className="mt-2 text-3xl font-bold"> */}
          <h2 className="mt-2 text-3xl font-bold text-orange-600">
            ₹{pendingPayments.toLocaleString()}
          </h2>
        </div>

        {/* <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"> */}
        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-gray-500">
            Completed Trips
          </p>

          {/* <h2 className="mt-2 text-3xl font-bold"> */}
          <h2 className="mt-2 text-3xl font-bold text-purple-600">
            {completedTrips}
          </h2>
        </div>
      </div>

      {/* Revenue Breakdown */}
      {/* <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-md"> */}
      <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl">
        <h2 className="mb-4 text-xl font-semibold">
          Revenue Breakdown
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {/* <div className="rounded-xl bg-slate-50 p-4"> */}
          <div className="rounded-xl bg-blue-50 p-4">
            <p className="text-gray-500">
              Today Revenue
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              ₹{totalRevenue.toLocaleString()}
            </h3>
          </div>

          {/* <div className="rounded-xl bg-slate-50 p-4"> */}
          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-gray-500">
              This Week Revenue
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              ₹{totalRevenue.toLocaleString()}
            </h3>
          </div>

          {/* <div className="rounded-xl bg-slate-50 p-4"> */}
          <div className="rounded-xl bg-purple-50 p-4">
            <p className="text-gray-500">
              This Month Revenue
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              ₹{totalRevenue.toLocaleString()}
            </h3>
          </div>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="mt-6 flex flex-wrap gap-4">
        <button className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black transition-all duration-300 hover:bg-yellow-500">
          Export Revenue Report
        </button>

        <button className="rounded-xl border border-gray-300 px-5 py-3 font-semibold transition-all duration-300 hover:bg-gray-50">
          Export Profit Report
        </button>

        <button className="rounded-xl border border-gray-300 px-5 py-3 font-semibold transition-all duration-300 hover:bg-gray-50">
          Export Booking Report
        </button>
      </div>
    </div>
  );
}

export default Reports;