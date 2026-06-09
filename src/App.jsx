import { Routes, Route } from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Reports from "./pages/Reports";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Masters from "./pages/Masters";

import Bookings from "./pages/bookings/Bookings";
import AddBooking from "./pages/bookings/AddBooking";
import BookingDetails from "./pages/bookings/BookingDetails";

function App() {
  return (
    <AdminLayout>
      <Routes>
        {/* Dashboard */}
        <Route
          path="/"
          element={<Dashboard />}
        />

        {/* Bookings */}
        <Route
          path="/bookings"
          element={<Bookings />}
        />

        <Route
          path="/bookings/new"
          element={<AddBooking />}
        />

        <Route
          path="/bookings/:id"
          element={<BookingDetails />}
        />

        {/* Leads */}
        <Route
          path="/leads"
          element={<Leads />}
        />

        {/* Masters */}
        <Route
          path="/masters"
          element={<Masters />}
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={<Reports />}
        />




        {/* Users */}
        <Route
          path="/users"
          element={<Users />}
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={<Settings />}
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
              <h1 className="text-7xl font-extrabold text-gray-900">
                404
              </h1>

              <p className="mt-4 text-lg text-gray-500">
  The page you're looking for doesn't exist.
</p>
              <button
                onClick={() => window.location.href = "/"}
                className="mt-6 rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-500"
              >
                Back to Dashboard
              </button>
            </div>
          }
        />
      </Routes>
    </AdminLayout>
  );
}

export default App;