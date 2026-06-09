// import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../context/BookingContext";
import {
    FiCalendar,
    FiTruck,
    FiCheckCircle,
    FiDollarSign,
    FiTrendingUp,
    FiClock,
} from "react-icons/fi";

function Dashboard() {
    const navigate = useNavigate();

    const { bookings } = useBookings();

    const [timeFilter, setTimeFilter] =
        useState("This Month");



    const totalBookings =
        bookings.length;

    const activeTrips =
        bookings.filter(
            (booking) =>
                booking.status ===
                "Driver Assigned" ||
                booking.status ===
                "Trip Started"
        ).length;

    const completedTrips =
        bookings.filter(
            (booking) =>
                booking.status ===
                "Trip Completed"
        ).length;

    const totalRevenue =
        bookings.reduce(
            (total, booking) =>
                total +
                Number(
                    booking.amount?.replace(
                        /[^0-9]/g,
                        ""
                    ) || 0
                ),
            0
        );

    const totalProfit =
        bookings.reduce(
            (total, booking) =>
                total +
                Number(
                    booking.profit?.replace(
                        /[^0-9-]/g,
                        ""
                    ) || 0
                ),
            0
        );

    const pendingPayments =
        bookings
            .filter(
                (booking) =>
                    booking.status ===
                    "Payment Pending"
            )
            .reduce(
                (total, booking) =>
                    total +
                    Number(
                        booking.amount?.replace(
                            /[^0-9]/g,
                            ""
                        ) || 0
                    ),
                0
            );

    const bookingsWithoutDriver = bookings.filter(
        (booking) =>
            !booking.driver ||
            booking.driver === "-"
    ).length;

    const bookingsWithoutVendor = bookings.filter(
        (booking) =>
            !booking.vendor ||
            booking.vendor === "-"
    ).length;

    const stats = [
        {
            title: "Total Bookings",
            value: totalBookings,
            icon: FiCalendar,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Active Trips",
            value: activeTrips,
            icon: FiTruck,
            color: "bg-purple-50 text-purple-600",
        },
        {
            title: "Completed Trips",
            value: completedTrips,
            icon: FiCheckCircle,
            color: "bg-green-50 text-green-600",
        },
        {
            title: "Revenue",
            value: `₹${totalRevenue.toLocaleString()}`,
            icon: FiDollarSign,
            color: "bg-yellow-50 text-yellow-600",
        },
        {
            title: "Profit",
            value: `₹${totalProfit.toLocaleString()}`,
            icon: FiTrendingUp,
            color: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Pending Payments",
            value: `₹${pendingPayments.toLocaleString()}`,
            icon: FiClock,
            color: "bg-red-50 text-red-600",
        },
    ];

    const recentBookings =
        [...bookings]
            .reverse()
            .slice(0, 5);

    return (<div>
        {/* Dashboard Hero */}
        <div className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-black via-gray-900 to-black p-8 text-white shadow-2xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                <div>
                    <div className="mb-3 inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-300">
                        ● Live Operations Dashboard
                    </div>

                    <h1 className="text-5xl font-extrabold tracking-tight">
                        Dashboard
                    </h1>

                    <p className="mt-3 max-w-2xl text-gray-300">
                        Monitor bookings, drivers, revenue, vendors and
                        business performance in real-time.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <button
                            onClick={() => navigate("/bookings/new")}
                            className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-300"
                        >
                            + New Booking
                        </button>

                        <button
                            onClick={() => navigate("/bookings")}
                            className="rounded-xl border border-gray-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:border-yellow-400"
                        >
                            View Bookings
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                        <p className="text-sm text-gray-400">
                            Bookings
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-yellow-400">
                            {totalBookings}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                        <p className="text-sm text-gray-400">
                            Revenue
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-green-400">
                            ₹{totalRevenue.toLocaleString()}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                        <p className="text-sm text-gray-400">
                            Active Trips
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-blue-400">
                            {activeTrips}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                        <p className="text-sm text-gray-400">
                            Profit
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-purple-400">
                            ₹{totalProfit.toLocaleString()}
                        </h3>
                    </div>
                </div>
            </div>
        </div>
        {/* KPI Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.title}
                        className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        {/* Glow Effect */}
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
                                    Live booking data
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

        {/* Operations Overview */}
        {/* <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl"> */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition-all duration-500 hover:shadow-2xl">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        Today's Operations
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Live operational snapshot
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => navigate("/bookings/new")}
                        className="rounded-xl bg-yellow-400 px-5 py-2 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-500"
                    >
                        + Add Booking
                    </button>

                    <button
                        onClick={() => navigate("/bookings")}
                        className="rounded-xl border border-gray-300 px-5 py-2 font-semibold transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50"
                    >
                        View Bookings
                    </button>
                </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-4">
                <div className="rounded-xl bg-blue-50 p-4">
                    <p className="text-sm text-gray-500">
                        Running Trips
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-blue-600">
                        {activeTrips}
                    </h3>
                </div>

                <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-sm text-gray-500">
                        Completed Trips
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-green-600">
                        {completedTrips}
                    </h3>
                </div>

                <div className="rounded-xl bg-purple-50 p-4">
                    <p className="text-sm text-gray-500">
                        Total Bookings
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-purple-600">
                        {totalBookings}
                    </h3>
                </div>

                <div className="rounded-xl bg-yellow-50 p-4">
                    <p className="text-sm text-gray-500">
                        Revenue
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-yellow-600">
                        ₹{totalRevenue.toLocaleString()}
                    </h3>
                </div>
            </div>
        </div>


        {/* Trip Status Breakdown */}
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900">
                Trip Status Breakdown
            </h2>

            <p className="mt-1 text-sm text-gray-500">
                Real-time booking pipeline
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-4 xl:grid-cols-7">
                {/* <div className="rounded-xl bg-blue-50 p-4 text-center"> */}
                <div className="group rounded-2xl bg-blue-50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-sm text-gray-500">New</p>
                    <h3 className="mt-2 text-2xl font-bold text-blue-600">
                        {bookings.filter(b => b.status === "New").length}
                    </h3>
                </div>

                {/* <div className="rounded-xl bg-green-50 p-4 text-center"> */}
                <div className="group rounded-2xl bg-green-50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-sm text-gray-500">Confirmed</p>
                    <h3 className="mt-2 text-2xl font-bold text-green-600">
                        {bookings.filter(b => b.status === "Confirmed").length}
                    </h3>
                </div>

                {/* <div className="rounded-xl bg-purple-50 p-4 text-center"> */}
                <div className="group rounded-2xl bg-purple-50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-sm text-gray-500">Driver Assigned</p>
                    <h3 className="mt-2 text-2xl font-bold text-purple-600">
                        {bookings.filter(b => b.status === "Driver Assigned").length}
                    </h3>
                </div>

                {/* <div className="rounded-xl bg-orange-50 p-4 text-center"> */}
                <div className="group rounded-2xl bg-orange-50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-sm text-gray-500">Trip Started</p>
                    <h3 className="mt-2 text-2xl font-bold text-orange-600">
                        {bookings.filter(b => b.status === "Trip Started").length}
                    </h3>
                </div>

                {/* <div className="rounded-xl bg-cyan-50 p-4 text-center"> */}
                <div className="group rounded-2xl bg-cyan-50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-sm text-gray-500">Completed</p>
                    <h3 className="mt-2 text-2xl font-bold text-cyan-600">
                        {bookings.filter(b => b.status === "Trip Completed").length}
                    </h3>
                </div>

                {/* <div className="rounded-xl bg-yellow-50 p-4 text-center"> */}
                <div className="group rounded-2xl bg-yellow-50 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-sm text-gray-500">Payment Pending</p>
                    <h3 className="mt-2 text-2xl font-bold text-yellow-600">
                        {bookings.filter(b => b.status === "Payment Pending").length}
                    </h3>
                </div>

                {/* <div className="rounded-xl bg-gray-100 p-4 text-center"> */}
                <div className="group rounded-2xl bg-gray-100 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-sm text-gray-500">Closed</p>
                    <h3 className="mt-2 text-2xl font-bold text-gray-700">
                        {bookings.filter(b => b.status === "Closed").length}
                    </h3>
                </div>
            </div>
        </div>




        {/* Pending Actions + Operations */}
        {/* Pending Actions + Operations */}
<div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
    <h2 className="mb-1 text-xl font-semibold">
        Pending Actions
    </h2>

    <p className="mb-4 text-sm text-gray-500">
        Items that need immediate attention
    </p>

    <div className="space-y-4">

    <div className="flex items-center justify-between rounded-2xl border border-red-100 bg-red-50 px-4 py-4 transition-all duration-300 hover:scale-[1.02]">
       <div>
                        <p className="font-medium text-gray-900">
                            Bookings Without Driver
                        </p>

                        <p className="text-xs text-gray-500">
                            Requires assignment
                        </p>
                    </div>

                    <span className="text-lg font-bold text-red-600">
                        {bookingsWithoutDriver}
                    </span>
                </div>

                {/* <div className="flex items-center justify-between rounded-xl bg-red-50 px-4 py-3"> */}
                <div className="flex items-center justify-between rounded-2xl border border-red-100 bg-red-50 px-4 py-4 transition-all duration-300 hover:scale-[1.02]">
                    <div>
                        <p className="font-medium text-gray-900">
                            Bookings Without Vendor
                        </p>

                        <p className="text-xs text-gray-500">
                            Requires assignment
                        </p>
                    </div>

                    <span className="text-lg font-bold text-red-600">
                        {bookingsWithoutVendor}
                    </span>
                </div>

                {/* <div className="flex items-center justify-between rounded-xl bg-orange-50 px-4 py-3"> */}
                <div className="flex items-center justify-between rounded-2xl border border-orange-100 bg-orange-50 px-4 py-4 transition-all duration-300 hover:scale-[1.02]">
                    <div>
                        <p className="font-medium text-gray-900">
                            Customer Payments Pending
                        </p>

                        <p className="text-xs text-gray-500">
                            Awaiting collection
                        </p>
                    </div>
                    {/* <span className="text-lg font-bold text-orange-600"> */}
                    <span className="text-lg font-bold text-orange-600">
    ₹{pendingPayments.toLocaleString()}
</span>
                </div>

                {/* <div className="flex items-center justify-between rounded-xl bg-orange-50 px-4 py-3"> */}
                <div className="flex items-center justify-between rounded-2xl border border-green-100 bg-green-50 px-4 py-4 transition-all duration-300 hover:scale-[1.02]">
                    <div>
                        <p className="font-medium text-gray-900">
                            Vendor Payments Pending
                        </p>

                        <p className="text-xs text-gray-500">
                            Awaiting settlement
                        </p>
                    </div>

                    <span className="text-lg font-bold text-green-600">
                        ₹0
                    </span>

                </div>
                </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <h2 className="mb-1 text-xl font-semibold">
                    Operations Snapshot
                </h2>

                <p className="mb-4 text-sm text-gray-500">
                    Current operational overview
                </p>


                <div className="space-y-4">


                    {/* <div className="flex items-center justify-between rounded-xl bg-green-50 px-4 py-3"> */}
                    <div className="flex items-center justify-between rounded-2xl border border-green-100 bg-green-50 px-4 py-4 transition-all duration-300 hover:scale-[1.02]">
                        <span className="font-medium">
                            Drivers Assigned
                        </span>

                        <span className="text-lg font-bold text-green-600">
                            {
                                bookings.filter(
                                    (booking) =>
                                        booking.driver &&
                                        booking.driver !== "-"
                                ).length
                            }
                        </span>
                    </div>

                    {/* <div className="flex justify-between"> */}
                    <div className="flex items-center justify-between rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4 transition-all duration-300 hover:scale-[1.02]">
                        <span>Trips Running</span>
                        <span className="font-semibold">
                            {activeTrips}
                        </span>
                    </div>

                    {/* <div className="flex justify-between"> */}
                    <div className="flex items-center justify-between rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4 transition-all duration-300 hover:scale-[1.02]">
                        <span>Trips Completed</span>
                        <span className="font-semibold">
                            {completedTrips}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl">
            <h2 className="mb-1 text-xl font-semibold">
                Quick Actions
            </h2>

            <p className="mb-4 text-sm text-gray-500">
                Frequently used actions
            </p>

            <div className="grid gap-4 md:grid-cols-3">
                <button
                    onClick={() =>
                        navigate("/bookings/new")
                    }
                    className="rounded-xl bg-yellow-400 px-5 py-2 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-500 active:scale-95"
                >
                    + Add Booking
                </button>

                <button
                    onClick={() =>
                        navigate("/leads")
                    }
                    className="rounded-xl bg-black px-5 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-gray-900 active:scale-95"
                >
                    View Leads
                </button>

                <button
                    onClick={() =>
                        navigate("/masters")
                    }
                    className="rounded-xl border border-gray-300 px-5 py-2 font-semibold transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50"
                >
                    Manage Masters
                </button>
            </div>
        </div>

        {/* Recent Bookings */}
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl">
            {/* <div className="mb-4 flex items-center justify-between"> */}
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                        Recent Bookings
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Latest booking activity
                    </p>
                </div>

                <button
                    onClick={() => navigate("/bookings")}
                    className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50"
                >
                    View All
                </button>
            </div>
            <div className="p-6">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>

                            <tr className="border-b bg-gradient-to-r from-slate-50 to-yellow-50">
                                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                    Booking ID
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
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentBookings.map((booking) => (
                                <tr
                                    key={booking.id}
                                    onClick={() =>
                                        navigate(`/bookings/${booking.id}`)
                                    }
                                    className="cursor-pointer border-b transition-colors duration-200 hover:bg-yellow-50"
                                >
                                    <td className="p-3 font-medium">
                                        {booking.id}
                                    </td>

                                    <td className="p-3">
                                        {booking.customer}
                                    </td>

                                    <td className="p-3">
                                        {booking.route}
                                    </td>

                                    <td className="p-3">
                                        {booking.amount}
                                    </td>

                                    <td className="p-3">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${booking.status === "New"
                                                ? "bg-blue-100 text-blue-700"
                                                : booking.status === "Confirmed"
                                                    ? "bg-green-100 text-green-700"
                                                    : booking.status === "Driver Assigned"
                                                        ? "bg-purple-100 text-purple-700"
                                                        : booking.status === "Trip Started"
                                                            ? "bg-orange-100 text-orange-700"
                                                            : booking.status === "Trip Completed"
                                                                ? "bg-cyan-100 text-cyan-700"
                                                                : booking.status === "Payment Pending"
                                                                    ? "bg-yellow-100 text-yellow-700"
                                                                    : booking.status === "Closed"
                                                                        ? "bg-gray-100 text-gray-700"
                                                                        : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {recentBookings.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="p-8 text-center text-gray-500"
                                    >
                                        No bookings available
                                    </td>
                                </tr>
                            )}


                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        {/* Revenue Summary */}
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl">
            <h2 className="mb-4 text-xl font-semibold">
                Revenue Summary
            </h2>

            <div className="grid gap-6 md:grid-cols-3">

                {/* <div className="rounded-2xl border border-gray-100 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"> */}
                <div className="group rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-slate-50 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <p className="text-gray-500">
                        Today
                    </p>

                    <p className="text-3xl font-bold text-gray-900">
                        ₹{totalRevenue.toLocaleString()}
                    </p>
                </div>

                {/* <div className="rounded-2xl border border-gray-100 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"> */}
                <div className="group rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-slate-50 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <p className="text-gray-500">
                        This Week
                    </p>

                    <p className="text-3xl font-bold text-gray-900">
                        ₹{totalRevenue.toLocaleString()}
                    </p>
                </div>

                {/* <div className="rounded-2xl border border-gray-100 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"> */}
                <div className="group rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-slate-50 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <p className="text-gray-500">
                        This Month
                    </p>

                    <p className="text-3xl font-bold text-gray-900">
                        ₹{totalRevenue.toLocaleString()}
                    </p>
                </div>

            </div>
        </div>
    </div>
    );
}

export default Dashboard;
