import { useNavigate } from "react-router-dom";
import { useBookings } from "../../context/BookingContext";

function BookingTable() {
  const navigate = useNavigate();
  const { bookings } = useBookings();

  const getStatusStyle = (status) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-700";

      case "Vendor Assigned":
  return "bg-indigo-100 text-indigo-700";


      case "Driver Assigned":
        return "bg-purple-100 text-purple-700";

case "Vehicle Assigned":
  return "bg-pink-100 text-pink-700";

      case "Trip Started":
        return "bg-orange-100 text-orange-700";

      case "Trip Completed":
        return "bg-cyan-100 text-cyan-700";

    


      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    // <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-xl">
      {/* <div className="overflow-x-auto"> */}
      <div className="max-h-[700px] overflow-auto">
        <table className="w-full">
        
          <thead className="sticky top-0 z-10">

          <tr className="border-b bg-gradient-to-r from-slate-50 to-yellow-50 shadow-sm">
            
              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Booking ID
              </th>

<th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
  Invoice
</th>
              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Date
              </th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Customer
              </th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Route
              </th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Amount
              </th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Vendor
              </th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Driver
              </th>

<th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
  Assignment
</th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Status
              </th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Profit
              </th>


              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                onClick={() =>
                  navigate(`/bookings/${booking.id}`)
                }
                // className="cursor-pointer border-b transition-all duration-200 hover:bg-yellow-50"
                className="cursor-pointer border-b odd:bg-white even:bg-slate-50/50 transition-all duration-300 hover:bg-yellow-50"
              >
                <td className="p-4">
                  {/* <span className="rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700"> */}
                  <span className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 shadow-sm">
                    {booking.id}
                  </span>
                </td>

                <td className="p-4 text-center font-medium text-gray-700">
  {booking.invoiceNumber || "-"}
</td>

                <td className="p-4">
                  {booking.date}
                </td>

                <td className="p-4 font-medium text-gray-900">
                  {booking.customer}
                </td>

                <td className="p-4">
                  {booking.route}
                </td>

               <td className="p-4">
  <span className="font-bold text-green-600">
    {booking.amount}
  </span>
</td>

              <td className="p-4">
  {booking.vendor && booking.vendor !== "-" ? (
    <span className="font-medium text-gray-800">
      {booking.vendor}
    </span>
  ) : (
    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
      Not Assigned
    </span>
  )}
</td>


<td className="p-4">
  {booking.driver && booking.driver !== "-" ? (
    <span className="font-medium text-gray-800">
      {booking.driver}
    </span>
  ) : (
    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
      Not Assigned
    </span>
  )}
</td>

<td className="p-4">
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      booking.assignmentStatus === "Pending"
        ? "bg-red-100 text-red-700"
        : "bg-green-100 text-green-700"
    }`}
  >
    {booking.assignmentStatus || "Pending"}
  </span>
</td>

                <td className="p-4">
                  <span
                    className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold shadow-sm ${getStatusStyle(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td className="p-4">
                  <span
                    className={`font-bold ${Number(
                      booking.profit?.replace(/[^0-9-]/g, "")
                    ) >= 0
                      ? "text-green-600"
                      : "text-red-600"
                      }`}
                  >
                    {booking.profit}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex gap-2">

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/bookings/${booking.id}`);
                      }}
                      // className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-gray-900"
                      className="rounded-xl bg-gradient-to-r from-black to-gray-900 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"

                    >
                      Details
                    </button>
                   

                    <button
  onClick={(e) => {
    e.stopPropagation();
  }}
  className="rounded-xl border border-blue-400 px-4 py-2 text-sm font-medium text-blue-700 transition-all duration-300 hover:bg-blue-50 hover:shadow-sm"
>
  Assign
</button>
                  </div>
                </td>
              </tr>
            ))}

            {bookings.length === 0 && (
              <tr>
                <td
                  colSpan="11"
                  className="p-12 text-center"
                >
                  <div>
                    <p className="text-lg font-semibold text-gray-700">
                      No bookings found
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      No bookings match your filters. Create a booking to start managing trips.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookingTable;