// import { useState } from "react";
import { useState } from "react";
import { motion } from "framer-motion";

// import { useState } from "react";
// import { useParams } from "react-router-dom";
import {
    useParams,
    useNavigate,
} from "react-router-dom";
import { useBookings } from "../../context/BookingContext";
import { vendors, drivers } from "../../data/masterData";

function BookingDetails() {
    const { id } = useParams();

    const navigate = useNavigate();

    const {
        getBookingById,
        updateBooking,
    } = useBookings();
    const booking =
        getBookingById(id);
    if (!booking) {
        return (
            <div className="rounded-2xl bg-white p-10 text-center shadow-md">
                <h2 className="text-2xl font-bold text-gray-900">
                    Booking Not Found
                </h2>

                <p className="mt-2 text-gray-500">
                    The requested booking could not be located.
                </p>
            </div>
        );
    }
    const [status, setStatus] = useState(
    booking.status || "Booking Created"
);

    // const [selectedVendor, setSelectedVendor] =
    //     useState("");
    const [selectedVendor, setSelectedVendor] =
        useState(booking.vendor || "");

    // const [selectedDriver, setSelectedDriver] =
    //     useState("");

    const [selectedDriver, setSelectedDriver] =
        useState(booking.driver || "");

    // const [vendorRate, setVendorRate] =
    //     useState("");

    // const [fuel, setFuel] = useState("");
    // const [driverDA, setDriverDA] = useState("");
    // const [otherExpenses, setOtherExpenses] =
    //     useState("");

    const [vendorRate, setVendorRate] =
        useState(booking.vendorRate || "");

    const [fuel, setFuel] =
        useState(booking.fuel || "");

    const [driverDA, setDriverDA] =
        useState(booking.driverDA || "");

    const [otherExpenses, setOtherExpenses] =
        useState(booking.otherExpenses || "");

    const selectedDriverData = drivers.find(
        (driver) => driver.name === selectedDriver
    );

    // const customerAmount = 4500;
    const customerAmount =
        Number(
            booking.amount?.replace(
                /[^0-9]/g,
                ""
            ) || 0
        );

    const totalExpenses =
        Number(vendorRate || 0) +
        Number(fuel || 0) +
        Number(driverDA || 0) +
        Number(otherExpenses || 0);

    const profit =
        customerAmount - totalExpenses;

    const handleSaveChanges = () => {
        updateBooking(id, {
            status,
            vendor: selectedVendor,
            driver: selectedDriver,
            vendorRate,
            fuel,
            driverDA,
            otherExpenses,
            profit: `₹${profit}`,
        });

        alert("Booking Updated Successfully");
    };
    const [openSections, setOpenSections] =
        useState({
            booking: true,
            customer: true,
            financial: true,
            vendor: true,
            driver: false,
             vehicle: false,
            expenses: false,
            timeline: false,
            notes: false,
        });
    const toggleSection = (section) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };


    const Section = ({
        title,
        sectionKey,
        children,
    }) => (
        <div className="group mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">

            <button
                onClick={() => toggleSection(sectionKey)}
                className="flex w-full items-center justify-between bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5 text-left transition-all duration-300"
            >
                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
                        Get Me Cab
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-white">
                        {title}
                    </h2>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400 text-xl font-bold text-black transition-transform duration-300 group-hover:rotate-180">
                    {openSections[sectionKey] ? "−" : "+"}
                </div>
            </button>

            {openSections[sectionKey] && (
                <div className="border-t border-gray-100 bg-gradient-to-b from-white to-slate-50 p-6">
                    {children}
                </div>
            )}
        </div>
    );
    const gstAmount =
        (customerAmount *
            Number(booking.gst || 0)) /
        100;

    const totalAmount =
        customerAmount +
        gstAmount +
        Number(
            booking.otherCharges || 0
        );

    const statusColor =
    status === "Trip Completed"
        ? "text-green-600"
        : status === "Cancelled"
        ? "text-red-600"
        : status === "Vehicle Assigned"
        ? "text-indigo-600"
        : status === "Driver Assigned"
        ? "text-purple-600"
        : status === "Vendor Assigned"
        ? "text-blue-600"
        : status === "Trip Started"
        ? "text-orange-600"
        : "text-slate-600";

    const summaryCards = [
        {
            title: "Revenue",
            value: `₹${customerAmount.toLocaleString()}`,
            subtitle: "Total customer billing",
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Expenses",
            value: `₹${totalExpenses.toLocaleString()}`,
            subtitle: "Operational cost",
            color: "bg-orange-50 text-orange-600",
        },
        {
            title: "Profit",
            value: `₹${profit.toLocaleString()}`,
            subtitle: "Net earnings",
            color:
                profit >= 0
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600",
        },
        {
            title: "Status",
            value: status,
            subtitle: "Current stage",
            // color: "bg-purple-50 text-purple-600",
            color: `bg-purple-50 ${statusColor}`,

        },
    ];


    return (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
    >
            {/* Header */}

            {/* Hero Header */}

            <button
                onClick={() => navigate("/bookings")}
                className="mb-4 rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50"
            >
                ← Back to Bookings
            </button>

            <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-black via-gray-900 to-black p-8 text-white shadow-2xl">

                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <div className="mb-3 inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-300">
                            ● Live Booking
                        </div>

                        <h1 className="text-5xl font-extrabold tracking-tight">
                            {booking.id}
                        </h1>

                        <p className="mt-3 text-gray-300">
                            {booking.customer} • {booking.route}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-4">

                            <div className="rounded-xl bg-white/10 px-4 py-3">
                                <p className="text-xs text-gray-400">
                                    Revenue
                                </p>

                                <p className="text-xl font-bold text-green-400">
                                    ₹{customerAmount.toLocaleString()}
                                </p>
                            </div>

                            <div className="rounded-xl bg-white/10 px-4 py-3">
                                <p className="text-xs text-gray-400">
                                    Profit
                                </p>

                                <p className="text-xl font-bold text-yellow-400">
                                    ₹{profit.toLocaleString()}
                                </p>
                            </div>
                            <div className="rounded-xl bg-white/10 px-4 py-3">
                                <p className="text-xs text-gray-400">
                                    Status
                                </p>

                                <p className="text-xl font-bold text-cyan-400">
                                    {status}
                                </p>
                            </div>

                        </div>

                    </div>

                   <div className="flex flex-col gap-3 lg:min-w-[280px]">

    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
        <p className="text-xs uppercase tracking-wider text-gray-400">
            Current Status
        </p>

        <p className="mt-2 text-xl font-bold text-yellow-400">
            {status}
        </p>
    </div>

    <select
        value={status}
        onChange={(e) => {
            const newStatus = e.target.value;

            setStatus(newStatus);

            updateBooking(id, {
                status: newStatus,
            });
        }}
        className="rounded-xl border border-gray-600 bg-black/30 px-4 py-3 font-semibold text-white"
    >
        <option>Booking Created</option>
<option>Vendor Assigned</option>
<option>Driver Assigned</option>
<option>Vehicle Assigned</option>
<option>Trip Started</option>
<option>Trip Completed</option>
<option>Payment Pending</option>
<option>Closed</option>
<option>Cancelled</option>
    </select>

    <button className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black transition-all duration-300 hover:scale-105">
        Print Invoice
    </button>

</div>

                </div>

            </div>


{/* Quick Actions */}

<div className="mb-8 grid gap-4 md:grid-cols-4">

    <button className="rounded-3xl border border-green-200 bg-green-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-semibold text-green-600">
            Assign Vendor
        </p>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
            Vendor Management
        </h3>
    </button>

    <button className="rounded-3xl border border-purple-200 bg-purple-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-semibold text-purple-600">
            Assign Driver
        </p>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
            Driver Allocation
        </h3>
    </button>

    <button className="rounded-3xl border border-orange-200 bg-orange-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-semibold text-orange-600">
    Assign Vehicle
</p>

<h3 className="mt-2 text-xl font-bold text-gray-900">
    Vehicle Allocation
</h3>
    </button>

    <button className="rounded-3xl border border-yellow-200 bg-yellow-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <p className="text-sm font-semibold text-yellow-700">
            Generate Invoice
        </p>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
            Billing & Finance
        </h3>
    </button>

</div>

            {/* Summary Cards */}
            <div className="mb-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {summaryCards.map((card) => (
                    <div
                        key={card.title}
                        className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

                        <div className="relative z-10">
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                {card.title}
                            </p>

                            <h3 className={`mt-3 text-3xl font-extrabold ${card.color.split(" ")[1]}`}>
                                {card.value}
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {card.subtitle}
                            </p>

                            <div className="mt-4 h-1 w-12 rounded-full bg-yellow-400 transition-all duration-500 group-hover:w-20"></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Booking Information */}
            <Section
                // title="Booking Information"
                title="Trip Overview"
                sectionKey="booking"
            >
                {/* <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"> */}
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    <Info
                        label="Date"
                        value={booking.bookingDate || booking.date}
                    />

                    <Info
                        label="Time"
                        value={booking.bookingTime || "-"}
                    />

                    <Info
                        label="Car Type"
                        value={booking.carType || "-"}
                    />

                    <Info
                        label="No of Days"
                        value={booking.noOfDays || "-"}
                    />
                    <Info
                        label="Route"
                        value={booking.route}
                    />

                    <Info
                        label="Invoice No"
                        value={booking.invoiceNumber || "-"}
                    />
                    <Info
                        label="Order ID"
                        value={booking.id}
                    />
                    <Info
                        label="Booking Status"
                        value={status}
                    />
                </div>
            </Section>

            {/* Customer Information */}
            <Section
                // title="Customer Information"
                title="Traveler Information"
                sectionKey="customer"
            >
                {/* <div className="grid gap-4 md:grid-cols-3"> */}
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">
                            Customer Name
                        </p>

                        <h3 className="mt-3 text-2xl font-bold text-gray-900">
                            {booking.customer}
                        </h3>

                        <div className="mt-4 h-1.5 w-16 rounded-full bg-blue-500"></div>
                    </div>

                    <div className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
                            Phone Number
                        </p>

                        <h3 className="mt-3 text-lg font-bold text-gray-900">
                            {booking.phone || "-"}
                        </h3>

                        <div className="mt-4 h-1.5 w-16 rounded-full bg-green-500"></div>
                    </div>


                    <div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                            Email Address
                        </p>

                        <h3 className="mt-3 text-lg font-bold text-gray-900">
                            {booking.email || "-"}
                        </h3>

                        <div className="mt-4 h-1.5 w-16 rounded-full bg-purple-500"></div>
                    </div>


                    <Info
                        label="Passengers"
                        value={booking.passengers || "-"}
                    />

                    <Info
                        label="Pickup Location"
                        value={booking.pickup || "-"}
                    />

                    <Info
                        label="Drop Location"
                        value={booking.drop || "-"}
                    />
                </div>
            </Section>

            {/* Financial Information */}
            <Section
                // title="Financial Information"
                title="Revenue & Settlement"
                sectionKey="financial"
            >
                {/* <div className="grid gap-4 md:grid-cols-4"> */}
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {/* <div className="mb-6 grid gap-4 md:grid-cols-3"> */}
                    <div className="xl:col-span-4 grid gap-4 md:grid-cols-3">

                        <div className="rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
                                Revenue
                            </p>

                            <h3 className="mt-3 text-3xl font-bold text-green-700">
                                {booking.amount}
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-yellow-100 bg-gradient-to-br from-yellow-50 to-white p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-600">
                                GST Amount
                            </p>

                            <h3 className="mt-3 text-3xl font-bold text-yellow-700">
                                ₹{gstAmount.toLocaleString()}
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                                Total Billing
                            </p>

                            <h3 className="mt-3 text-3xl font-bold text-blue-700">
                                ₹{totalAmount.toLocaleString()}
                            </h3>
                        </div>

                    </div>

                    <Info
                        label="Amount"
                        value={booking.amount}
                    />



                    <Info
                        label="GST"
                        value={`${booking.gst || 0}%`}
                    />
                    <Info
                        label="Other Charges"
                        value={`₹${booking.otherCharges || 0}`}
                    />
                    <Info
                        label="Total"
                        value={`₹${totalAmount.toLocaleString()}`}
                    />
                    <Info
                        label="TDS"
                        value={`${booking.tds || 0}%`}
                    />
                    <Info
                        label="Received Amount"
                        value="₹0"
                    />
                    <Info
                        label="Gateway"
                        value={booking.gateway || "-"}
                    />
                    <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                            Outstanding Balance
                        </p>

                        <h3 className="mt-3 text-2xl font-bold text-red-600">
                            ₹{totalAmount.toLocaleString()}
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Pending customer payment
                        </p>

                    </div>
                </div>
            </Section>

            {/* Vendor Information */}
            {(status === "Vendor Assigned" ||
 status === "Driver Assigned" ||
 status === "Vehicle Assigned" ||
 status === "Trip Started" ||
 status === "Trip Completed" ||
 status === "Payment Pending" ||
 status === "Closed") && (
                    <Section
                        // title="Vendor Information"
                        title="Vendor Assignment"
                        sectionKey="vendor"
                    >
                        <div className="grid gap-4 md:grid-cols-2">
                            <select
                                value={selectedVendor}
                                onChange={(e) => {
                                    const vendor =
                                        e.target.value;

                                    setSelectedVendor(vendor);

                                    updateBooking(id, {
                                        vendor,
                                    });
                                }}
                                // className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-yellow-400 focus:outline-none"
                                className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
                            >
                                <option>Select Vendor</option>

                                {vendors.map((vendor) => (
                                    <option
                                        key={vendor}
                                        value={vendor}
                                    >
                                        {vendor}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="number"
                                placeholder="Enter Vendor Amount"
                                value={vendorRate}
                                onChange={(e) =>
                                    setVendorRate(
                                        e.target.value
                                    )
                                }
                                // className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                                className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
                            />
                        </div>
                        {selectedVendor && (
                            <div className="mt-6 grid gap-4 md:grid-cols-3">

                                <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Assigned Vendor
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-green-700">
                                        {selectedVendor}
                                    </h3>
                                </div>

                                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Vendor Rate
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-blue-700">
                                        ₹{Number(vendorRate || 0).toLocaleString()}
                                    </h3>
                                </div>

                                <div className="rounded-2xl border border-yellow-100 bg-yellow-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Profit Estimate
                                    </p>

                                    <h3
                                        className={`mt-2 text-lg font-bold ${profit >= 0
                                            ? "text-green-600"
                                            : "text-red-600"
                                            }`}
                                    >
                                        ₹{profit.toLocaleString()}
                                    </h3>
                                </div>

                            </div>
                        )}
                    </Section>
                )}

            {/* Driver Information */}
            {(status === "Driver Assigned" ||
 status === "Vehicle Assigned" ||
 status === "Trip Started" ||
 status === "Trip Completed" ||
 status === "Payment Pending" ||
 status === "Closed") && (
                    <Section
                        // title="Driver Information"
                        title="Driver Allocation"
                        sectionKey="driver"
                    >
                        {/* <div className="grid gap-4 md:grid-cols-2"> */}
                        <div className="grid gap-5 md:grid-cols-2">
                            <select
                                value={selectedDriver}
                                onChange={(e) => {
                                    const driver =
                                        e.target.value;

                                    setSelectedDriver(driver);

                                    updateBooking(id, {
                                        driver,
                                    });
                                }}
                                // className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-yellow-400 focus:outline-none"
                                // className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm transition-all duration-300 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 focus:outline-none"
                                className="rounded-3xl border border-purple-200 bg-purple-50 px-5 py-4 text-lg font-semibold shadow-sm transition-all duration-300 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                            >
                                <option>Select Driver</option>

                                {drivers.map((driver) => (
                                    <option
                                        key={driver.phone}
                                        value={driver.name}
                                    >
                                        {driver.name}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="text"
                                readOnly
                                value={
                                    selectedDriverData
                                        ? selectedDriverData.phone
                                        : ""
                                }
                                placeholder="Driver Mobile Number"
                                // className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-700"
                                // className="rounded-xl border border-gray-300 bg-slate-50 px-4 py-3 text-gray-700 shadow-sm"
                                className="rounded-3xl border border-blue-200 bg-blue-50 px-5 py-4 text-lg font-semibold text-gray-800 shadow-sm"
                            />
                        </div>

                        {selectedDriver && (
                            <div className="mt-6 grid gap-4 md:grid-cols-3">

                                <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Driver Name
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-purple-700">
                                        {selectedDriver}
                                    </h3>
                                </div>

                                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Mobile Number
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-blue-700">
                                        {selectedDriverData?.phone || "-"}
                                    </h3>
                                </div>

                                <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Driver Status
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-green-700">
                                        Assigned
                                    </h3>
                                </div>

                            </div>
                        )}


                    </Section>
                )}

                {/* Vehicle Information */}

{(status === "Vehicle Assigned" ||
  status === "Trip Started" ||
  status === "Trip Completed" ||
  status === "Payment Pending" ||
  status === "Closed") && (

<Section
  title="Vehicle Assignment"
  sectionKey="vehicle"
>
  <div className="grid gap-5 md:grid-cols-2">

    <input
      type="text"
      placeholder="Enter Vehicle Number"
      value={booking.vehicleNumber || ""}
      onChange={(e) =>
        updateBooking(id, {
          vehicleNumber: e.target.value,
        })
      }
      className="rounded-3xl border border-indigo-200 bg-indigo-50 px-5 py-4 text-lg font-semibold shadow-sm transition-all duration-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
    />

  </div>

  {booking.vehicleNumber && (
    <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">

      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
        Assigned Vehicle
      </p>

      <h3 className="mt-2 text-xl font-bold text-indigo-700">
        {booking.vehicleNumber}
      </h3>

    </div>
  )}
</Section>

)}

            {/* Expenses */}
            {(status === "Trip Completed" ||
                status === "Payment Pending" ||
                status === "Closed") && (
                    <Section
                        title="Expenses"
                        sectionKey="expenses"
                    >
                        {/* <div className="grid gap-4 md:grid-cols-3"> */}
                        <div className="grid gap-5 md:grid-cols-3">
                            <div className="mb-6 rounded-3xl border border-orange-100 bg-gradient-to-r from-orange-50 to-yellow-50 p-6">

                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                                    Total Expenses
                                </p>

                                <h3 className="mt-3 text-4xl font-bold text-orange-700">
                                    ₹{totalExpenses.toLocaleString()}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Combined trip operational costs
                                </p>

                            </div>

                            <input
                                type="number"
                                placeholder="Fuel expense"
                                value={fuel}
                                onChange={(e) =>
                                    setFuel(e.target.value)
                                }
                                // className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                                className="w-full rounded-3xl border border-blue-200 bg-blue-50 px-5 py-4 text-lg font-semibold text-gray-900 shadow-sm transition-all duration-300 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                            />

                            <input
                                type="number"
                                placeholder="Driver allowance"
                                value={driverDA}
                                onChange={(e) =>
                                    setDriverDA(
                                        e.target.value
                                    )
                                }
                                // className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                                className="w-full rounded-3xl border border-green-200 bg-green-50 px-5 py-4 text-lg font-semibold text-gray-900 shadow-sm transition-all duration-300 focus:border-green-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-green-100"
                            />

                            <input
                                type="number"
                                placeholder="Parking, Toll, Misc"
                                value={otherExpenses}
                                onChange={(e) =>
                                    setOtherExpenses(
                                        e.target.value
                                    )
                                }
                                // className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                                className="w-full rounded-3xl border border-purple-200 bg-purple-50 px-5 py-4 text-lg font-semibold text-gray-900 shadow-sm transition-all duration-300 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-100"
                            />
                        </div>

                        <div className="mt-6 grid gap-4 md:grid-cols-4">

                            <div className="rounded-2xl bg-blue-50 p-4">
                                <p className="text-xs uppercase tracking-wider text-blue-600">
                                    Fuel
                                </p>

                                <h4 className="mt-2 text-xl font-bold">
                                    ₹{Number(fuel || 0).toLocaleString()}
                                </h4>
                            </div>

                            <div className="rounded-2xl bg-green-50 p-4">
                                <p className="text-xs uppercase tracking-wider text-green-600">
                                    Driver DA
                                </p>

                                <h4 className="mt-2 text-xl font-bold">
                                    ₹{Number(driverDA || 0).toLocaleString()}
                                </h4>
                            </div>

                            <div className="rounded-2xl bg-purple-50 p-4">
                                <p className="text-xs uppercase tracking-wider text-purple-600">
                                    Other
                                </p>

                                <h4 className="mt-2 text-xl font-bold">
                                    ₹{Number(otherExpenses || 0).toLocaleString()}
                                </h4>
                            </div>

                            <div className="rounded-2xl bg-yellow-50 p-4">
                                <p className="text-xs uppercase tracking-wider text-yellow-700">
                                    Profit
                                </p>

                                <h4
                                    className={`mt-2 text-xl font-bold ${profit >= 0
                                        ? "text-green-600"
                                        : "text-red-600"
                                        }`}
                                >
                                    ₹{profit.toLocaleString()}
                                </h4>
                            </div>

                        </div>

                        {(fuel || driverDA || otherExpenses) && (
                            <div className="mt-6 grid gap-4 md:grid-cols-4">

                                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Fuel
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-blue-700">
                                        ₹{Number(fuel || 0).toLocaleString()}
                                    </h3>
                                </div>

                                <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Driver DA
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-purple-700">
                                        ₹{Number(driverDA || 0).toLocaleString()}
                                    </h3>
                                </div>

                                <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Other Expenses
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-orange-700">
                                        ₹{Number(otherExpenses || 0).toLocaleString()}
                                    </h3>
                                </div>

                                <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Total Expenses
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-red-700">
                                        ₹{totalExpenses.toLocaleString()}
                                    </h3>
                                </div>

                            </div>
                        )}
                    </Section>
                )}

            {/* Trip Timeline */}
            <Section
                title="Trip Timeline"
                sectionKey="timeline"
            >
                <div className="relative space-y-6">

                    <div className="mb-6 rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-yellow-100 p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-yellow-700">
                            Current Booking Status
                        </p>

                        <p className="mt-2 text-xl font-bold text-gray-900">
                            {status}
                        </p>
                    </div>

                    {/* Timeline Line */}
                    <div className="absolute left-[5px] top-24 h-[85%] w-[2px] bg-gray-200"></div>

                    {/* Booking Created */}
                    <div className="relative flex items-start gap-4">
                        <div className="mt-1 h-3 w-3 rounded-full bg-green-500 ring-4 ring-green-100"></div>

                        <div>
                            <p className="font-semibold text-gray-900">
                                Booking Created
                            </p>

                            <p className="text-sm text-gray-500">
                                01 Jun 2026 • 10:30 AM
                            </p>
                        </div>
                    </div>

                    {/* Vendor Assigned */}
                    <div className="relative flex items-start gap-4">
                        <div className="mt-1 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-blue-100"></div>

                        <div>
                            <p className="font-semibold text-gray-900">
                                Vendor Assigned
                            </p>

                            <p className="text-sm text-gray-500">
                                {selectedVendor || "Awaiting Assignment"}
                            </p>
                        </div>
                    </div>

                    {/* Driver Assigned */}
                    <div className="relative flex items-start gap-4">
                        <div className="mt-1 h-3 w-3 rounded-full bg-purple-500 ring-4 ring-purple-100"></div>

                        <div>
                            <p className="font-semibold text-gray-900">
                                Driver Assigned
                            </p>

                            <p className="text-sm text-gray-500">
                                {selectedDriver || "Awaiting Assignment"}
                            </p>
                        </div>
                    </div>

                    {/* Vehicle Assigned */}
<div className="relative flex items-start gap-4">
    <div className="mt-1 h-3 w-3 rounded-full bg-indigo-500 ring-4 ring-indigo-100"></div>

    <div>
        <p className="font-semibold text-gray-900">
            Vehicle Assigned
        </p>

        <p className="text-sm text-gray-500">
            {booking.vehicleNumber || "Awaiting Assignment"}
        </p>
    </div>
</div>

                    {/* Trip Started */}
                    <div className="relative flex items-start gap-4">
                        <div className="mt-1 h-3 w-3 rounded-full bg-orange-500 ring-4 ring-orange-100"></div>

                        <div>
                            <p className="font-semibold text-gray-900">
                                Trip Started
                            </p>

                            <p className="text-sm text-gray-500">
                                Awaiting Update
                            </p>
                        </div>
                    </div>

                    {/* Trip Completed */}
                    <div className="relative flex items-start gap-4">
                        <div className="mt-1 h-3 w-3 rounded-full bg-cyan-500 ring-4 ring-cyan-100"></div>

                        <div>
                            <p className="font-semibold text-gray-900">
                                Trip Completed
                            </p>

                            <p className="text-sm text-gray-500">
                                Awaiting Update
                            </p>
                        </div>
                    </div>

                    {/* Payment Received */}
                    <div className="relative flex items-start gap-4">
                        <div className="mt-1 h-3 w-3 rounded-full bg-yellow-500 ring-4 ring-yellow-100"></div>

                        <div>
                            <p className="font-semibold text-gray-900">
                                Payment Received
                            </p>

                            <p className="text-sm text-gray-500">
                                Awaiting Payment
                            </p>
                        </div>
                    </div>

                    {/* Booking Closed */}
                    <div className="relative flex items-start gap-4">
                        <div className="mt-1 h-3 w-3 rounded-full bg-gray-500 ring-4 ring-gray-100"></div>

                        <div>
                            <p className="font-semibold text-gray-900">
                                Booking Closed
                            </p>

                            <p className="text-sm text-gray-500">
                                Awaiting Closure
                            </p>
                        </div>
                    </div>

                </div>
            </Section>

            {/* Settlement */}
            {status === "Closed" && (
                <Section
                    title="Settlement & Profit"
                    sectionKey="notes"
                >
                    <div className="grid gap-4 md:grid-cols-4">

                        <Info
                            label="Customer Amount"
                            value={`₹${totalAmount.toLocaleString()}`}
                        />

                        <Info
                            label="Vendor Rate"
                            value={`₹${Number(vendorRate || 0).toLocaleString()}`}
                        />

                        <Info
                            label="Total Expenses"
                            value={`₹${totalExpenses.toLocaleString()}`}
                        />

                        <Info
                            label="Profit"
                            value={`₹${profit.toLocaleString()}`}
                        />
                    </div>
                </Section>
            )}
            <div className="sticky bottom-4 mt-10">

                <div className="flex flex-col gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-2xl backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-600">
                            Booking Actions
                        </p>

                        <h3 className="mt-1 text-xl font-bold text-gray-900">
                            Manage Booking Workflow
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Save changes, print invoices and keep trip records updated.
                        </p>

                    </div>

                    <div className="flex flex-wrap gap-3">

                        <button
                            className="rounded-xl border border-gray-300 px-5 py-3 font-medium transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50"
                        >
                            Print Invoice
                        </button>

                        <button
                            className="rounded-xl border border-gray-300 px-5 py-3 font-medium transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50"
                        >
                            Share Details
                        </button>

                        <button
                            onClick={handleSaveChanges}
                            className="rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 px-8 py-3 font-semibold text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
                        >
                            Save Changes
                        </button>

                    </div>

                </div>

            </div>
    
        </motion.div>
    );

}

function Info({ label, value }) {
    return (
        <div className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-gradient-to-br from-white via-white to-slate-50 p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-yellow-300 hover:shadow-2xl">

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

            <div className="relative z-10">
                {/* <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500"> */}
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">
                    {label}
                </p>

                {/* <p className="mt-3 break-words text-lg font-bold text-gray-900"> */}
                <p className="mt-4 break-words text-xl font-bold text-gray-900">
                    {value || "-"}
                </p>

                <div className="mt-4 h-1 w-12 rounded-full bg-yellow-400 transition-all duration-500 group-hover:w-20">

                </div>
            </div>
        </div>
    );
}
export default BookingDetails;