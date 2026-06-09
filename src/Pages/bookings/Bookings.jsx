import BookingTable from "../../components/bookings/BookingTable";
import {
  FiCalendar,
  FiTruck,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../../context/BookingContext";

function Bookings() {
  const navigate = useNavigate();
  const { bookings } = useBookings();
  const totalBookings = bookings.length;

const runningTrips = bookings.filter(
  booking =>
    booking.status === "Trip Started"
).length;

const completedTrips = bookings.filter(
  booking =>
    booking.status === "Trip Completed"
).length;



const unassignedTrips = bookings.filter(
  booking =>
    booking.assignmentStatus === "Pending"
).length;


const stats = [
  {
    title: "Total Bookings",
    value: totalBookings,
    subtitle: "Total trips in system",
    icon: FiCalendar,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Running Trips",
    value: runningTrips,
    subtitle: "Active ongoing journeys",
    icon: FiTruck,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Completed Trips",
    value: completedTrips,
    subtitle: "Successfully completed trips",
    icon: FiCheckCircle,
    color: "bg-green-50 text-green-600",
  },
  {
  title: "Unassigned Trips",
  value: unassignedTrips,
  subtitle: "Vendor / Driver / Vehicle not assigned",
  icon: FiClock,
  color: "bg-orange-50 text-orange-600",
},
];

  return (<div>
    {/* Header */} 
    <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-black via-gray-900 to-black p-8 text-white shadow-2xl">
  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

    <div>
      <div className="mb-3 inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-300">
        ● Booking Management
      </div>

      <h1 className="text-5xl font-extrabold tracking-tight">
        Bookings
      </h1>

      <p className="mt-3 max-w-2xl text-gray-300">
        Centralized trip management, operations tracking and booking control.
      </p>
    </div>

    <div className="flex gap-3">
      <button
        onClick={() => navigate("/bookings/new")}
        className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-300"
      >
        + New Booking
      </button>

      <button
        className="rounded-xl border border-gray-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:border-yellow-400"
      >
        Export Report
      </button>
    </div>

  </div>
</div>
    {/* Summary Cards */}
<div className="mb-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
  {stats.map((stat) => {
    const Icon = stat.icon;

    return (
      <div
        key={stat.title}
        className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

        <div className="relative z-10 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              {stat.title}
            </p>

            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900">
              {stat.value}
            </h2>

            <p className="mt-2 text-xs text-gray-500">
              {stat.subtitle}
            </p>
          </div>

          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.color}`}
          >
            <Icon size={26} />
          </div>
        </div>

        <div className="mt-5 h-1 w-16 rounded-full bg-yellow-400 transition-all duration-500 group-hover:w-28"></div>
      </div>
    );
  })}
</div>

{/* Filters */}
<div className="mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-xl">

  <div className="border-b border-gray-100 p-5">
    <h2 className="text-xl font-semibold text-gray-900">
      Filters & Search
    </h2>

    <p className="mt-1 text-sm text-gray-500">
      Quickly locate bookings, customers, vendors and trip records
    </p>
  </div>

  <div className="p-5">
    <div className="grid gap-4 md:grid-cols-6">

      <input
        type="text"
        placeholder="Search booking ID, customer, route or phone..."
        className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 transition-all duration-300 focus:border-yellow-400 focus:outline-none focus:ring-4 focus:ring-yellow-100"
      />

      <select className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 transition-all duration-300 focus:border-yellow-400 focus:outline-none focus:ring-4 focus:ring-yellow-100">
        <option>All Status</option>
<option>New</option>
<option>Vendor Assigned</option>
<option>Driver Assigned</option>
<option>Vehicle Assigned</option>
<option>Trip Started</option>
<option>Trip Completed</option>
<option>Cancelled</option>
      </select>

      <input
        type="date"
        className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 transition-all duration-300 focus:border-yellow-400 focus:outline-none focus:ring-4 focus:ring-yellow-100"
      />

      <select className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 transition-all duration-300 focus:border-yellow-400 focus:outline-none focus:ring-4 focus:ring-yellow-100">
        <option>All Vendors</option>
      </select>

      <select className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 transition-all duration-300 focus:border-yellow-400 focus:outline-none focus:ring-4 focus:ring-yellow-100">
        <option>All Drivers</option>
      </select>

      <button className="rounded-xl border border-gray-300 px-4 py-3 font-medium transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50">
  Reset Filters
</button>

    </div>
  </div>
</div>
    

   {/* Table Header */}

<div className="mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md">

  <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">

    <div>
      <h2 className="text-2xl font-bold text-gray-900">
        Booking Records
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        View and manage all booking activities
      </p>
    </div>

    <div className="flex flex-wrap items-center gap-3">

      <div className="rounded-xl bg-blue-50 px-4 py-2">
        <span className="text-sm font-medium text-blue-700">
          Total: {totalBookings}
        </span>
      </div>

      <div className="rounded-xl bg-green-50 px-4 py-2">
        <span className="text-sm font-medium text-green-700">
          Completed: {completedTrips}
        </span>
      </div>

      <div className="rounded-xl bg-orange-50 px-4 py-2">
        <span className="text-sm font-medium text-orange-700">
          Unassigned: {unassignedTrips}
        </span>
      </div>

    </div>

  </div>

</div>

{/* Booking Table */}

<div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-xl">
  <BookingTable />
</div>
</div>
);
}
export default Bookings;
