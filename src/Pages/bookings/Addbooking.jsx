import { useState } from "react";
import Select from "react-select";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../../context/BookingContext";
import {
    carTypes,
    gateways,
    //   vendors,
    //   drivers,
    leadSources,
} from "../../data/masterData";
import { cities } from "../../data/cities";

function AddBooking() {
    const navigate = useNavigate();
    const { addBooking } = useBookings();

    const [customerName, setCustomerName] =
        useState("");


    const [source, setSource] =
        useState("");

    const [destination, setDestination] =
        useState("");

    const [amount, setAmount] =
        useState("");

    const [invoiceNumber, setInvoiceNumber] =
        useState("");

    const [tripType, setTripType] =
        useState("");

    const [gst, setGst] =
        useState("0");

    const [tds, setTds] =
        useState("0");

    const [gateway, setGateway] =
        useState("");

    const [otherCharges, setOtherCharges] =
        useState("");
    const [leadSource, setLeadSource] =
        useState("");

    //   const [selectedVendor, setSelectedVendor] =
    //     useState("");

    //   const [selectedDriver, setSelectedDriver] =
    //     useState("");


    const [phone, setPhone] =
        useState("");

    const [email, setEmail] =
        useState("");

    // const [passengers, setPassengers] =
    //     useState("");

    const [carType, setCarType] =
        useState("");

    const [noOfDays, setNoOfDays] =
        useState("");

    const [bookingDate, setBookingDate] =
        useState("");

    const [bookingTime, setBookingTime] =
        useState("");

    const [passengers, setPassengers] =
        useState("");

    const cityOptions = cities.map((city) => ({
        value: city,
        label: city,
    }));



    //   const vendorOptions = vendors.map(
    //     (vendor) => ({
    //       value: vendor,
    //       label: vendor,
    //     })
    //   );

    //   const driverOptions = drivers.map(
    //     (driver) => ({
    //       value: driver.name,
    //       label: driver.name,
    //     })
    //   );

    const handleSaveBooking = () => {

        if (
            !customerName ||
            !phone ||
            !source ||
            !destination ||
            !amount
        ) {
            // alert("Please fill all required fields");
            alert(
                "Customer Name, Phone, Route and Amount are required"
            );
            return;
        }

        const booking = {
            id: `GMC-${Date.now()}`,
            invoiceNumber,
            date: new Date().toLocaleDateString(),
            customer: customerName || "Customer",
            phone,
            email,
            // passengers: passengers,
            passengers: passengers || 1,
            route: `${source} → ${destination}`,
            pickup: source,
            drop: destination,
            amount: `₹${amount || 0}`,
            carType,
            noOfDays,
            bookingDate,
            bookingTime,
            vendor: "",
            driver: "",
            vehicleNumber: "",
            status: "Booking Created",
  assignmentStatus: "Pending",
            // status: "New",
            profit: "₹0",
            tripType,
            leadSource,
            gst,
            tds,
            gateway,
            otherCharges,

        };

        addBooking(booking);

        navigate("/bookings");
    };
    const customSelectStyles = {
        control: (provided, state) => ({
            ...provided,
            minHeight: "50px",
            borderRadius: "12px",
            borderColor: state.isFocused
                ? "#facc15"
                : "#d1d5db",
            boxShadow: "none",
            "&:hover": {
                borderColor: "#facc15",
            },
        }),

        placeholder: (provided) => ({
            ...provided,
            color: "#6b7280",
        }),

        menu: (provided) => ({
            ...provided,
            borderRadius: "12px",
            overflow: "hidden",
        }),
    };
    // styles={customSelectStyles}
    return (
        <div>

            <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-black via-gray-900 to-black p-8 text-white shadow-2xl">

                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <div className="mb-3 inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-300">
                            ● New Booking
                        </div>

                        <h1 className="text-5xl font-extrabold tracking-tight">
                            Create Booking
                        </h1>

                        <p className="mt-3 max-w-2xl text-gray-300">
                            Capture customer information, trip details and financial records in one streamlined workflow.
                        </p>

                    </div>

                    <div className="flex gap-4">

                        <div className="rounded-2xl bg-white/10 px-5 py-4">
                            <p className="text-xs uppercase tracking-wider text-gray-400">
                                Status
                            </p>

                            <h3 className="mt-2 text-xl font-bold text-yellow-400">
                                Draft
                            </h3>
                        </div>

                        <div className="rounded-2xl bg-white/10 px-5 py-4">
                            <p className="text-xs uppercase tracking-wider text-gray-400">
                                Workflow
                            </p>

                            <h3 className="mt-2 text-xl font-bold text-green-400">
                                New Booking
                            </h3>
                        </div>

                    </div>

                </div>

            </div>

            {/* Booking Information */}

            <div className="group mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
                        Get Me Cab
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-white">
                        Trip Information
                    </h2>

                    <p className="mt-1 text-sm text-gray-400">
                        Route planning, vehicle selection and schedule details
                    </p>
                </div>

                <div className="p-6">

                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) =>
                                setBookingDate(e.target.value)
                            }
                            // className="rounded-lg border border-gray-300 px-4 py-2"
                            className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                        />

                        <input
                            type="time"
                            value={bookingTime}
                            onChange={(e) =>
                                setBookingTime(e.target.value)
                            }
                            // className="rounded-lg border border-gray-300 px-4 py-2"
                            className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                        />

                        <select
                            value={carType}
                            onChange={(e) =>
                                setCarType(e.target.value)
                            }
                            // className="rounded-lg border border-gray-300 px-4 py-2"
                            className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                        >
                            <option value="">
                                Select Car Type
                            </option>

                            {carTypes.map((car) => (
                                <option
                                    key={car}
                                    value={car}
                                >
                                    {car}
                                </option>
                            ))}
                        </select>
                        <input
                            type="number"
                            value={noOfDays}
                            onChange={(e) =>
                                setNoOfDays(e.target.value)
                            }
                            // placeholder="No of Days"
                            placeholder="Number Of Days"
                            // className="rounded-lg border border-gray-300 px-4 py-2"
                            className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
                        />
                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <Select
                            options={cityOptions}
                            styles={customSelectStyles}
                            placeholder="Select Source City"
                            onChange={(selected) =>
                                setSource(selected.value)
                            }
                            isSearchable
                        />

                        <Select
                            options={cityOptions}
                            styles={customSelectStyles}
                            placeholder="Select Destination City"
                            onChange={(selected) =>
                                setDestination(selected.value)
                            }
                            isSearchable
                        />
                    </div>
                </div>  {/* p-6 */}
            </div> {/* Trip Information Card */}

           {/* Journey Details */}

<div className="group mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
    <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">
        <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
            Get Me Cab
        </p>

        <h2 className="mt-1 text-xl font-bold text-white">
            Journey Details
        </h2>

        <p className="mt-1 text-sm text-gray-400">
            Passenger count, trip category and lead source tracking
        </p>
    </div>

    <div className="p-6">
        <div className="grid gap-4 md:grid-cols-3">

            <select
                value={tripType}
                onChange={(e) =>
                    setTripType(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            >
                <option value="">
                    Select Trip Type
                </option>
                <option>One Way</option>
                <option>Round Trip</option>
                <option>Local</option>
                <option>Airport Transfer</option>
            </select>

            <select
                value={leadSource}
                onChange={(e) =>
                    setLeadSource(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            >
                <option value="">
                    Where did this lead come from?
                </option>

                {leadSources.map((source) => (
                    <option
                        key={source}
                        value={source}
                    >
                        {source}
                    </option>
                ))}
            </select>

            <input
                type="number"
                value={passengers}
                onChange={(e) =>
                    setPassengers(e.target.value)
                }
                placeholder="Number of Passengers"
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            />

        </div>
    </div>
</div>

{/* Customer Information */}
          {/* Customer Information */}

<div className="group mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
    <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">
        <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
            Get Me Cab
        </p>

        <h2 className="mt-1 text-xl font-bold text-white">
            Customer Information
        </h2>

        <p className="mt-1 text-sm text-gray-400">
            Customer profile and communication details
        </p>
    </div>

    <div className="p-6">
        <div className="grid gap-4 md:grid-cols-3">

            <input
                type="text"
                placeholder="Enter customer full name"
                value={customerName}
                onChange={(e) =>
                    setCustomerName(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            />

            <input
                type="tel"
                maxLength={10}
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) =>
                    setPhone(
                        e.target.value.replace(/\D/g, "")
                    )
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            />

            <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) =>
                    setEmail(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            />

        </div>
    </div>
</div>


{/* Financial Information */}

<div className="group mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
    <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">
        <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
            Get Me Cab
        </p>

        <h2 className="mt-1 text-xl font-bold text-white">
            Financial Information
        </h2>

        <p className="mt-1 text-sm text-gray-400">
            Revenue, taxes and payment gateway details
        </p>
    </div>

    <div className="p-6">
        <div className="grid gap-4 md:grid-cols-6">

            <input
                type="text"
                placeholder="Invoice Number"
                value={invoiceNumber}
                onChange={(e) =>
                    setInvoiceNumber(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            />

            <input
                type="number"
                placeholder="Booking Amount"
                value={amount}
                onChange={(e) =>
                    setAmount(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            />

            <select
                value={gst}
                onChange={(e) =>
                    setGst(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-yellow-400 focus:outline-none"
            >
                <option value="">Select GST Rate</option>
                <option>0%</option>
                <option>5%</option>
                <option>18%</option>
            </select>

            <input
                type="number"
                value={otherCharges}
                onChange={(e) =>
                    setOtherCharges(e.target.value)
                }
                placeholder="Parking, Toll, etc."
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-yellow-400 focus:outline-none"
            />

            <select
                value={tds}
                onChange={(e) =>
                    setTds(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-yellow-400 focus:outline-none"
            >
                <option value="">
                    Select TDS
                </option>

                <option>0%</option>
                <option>2%</option>
            </select>

            <select
                value={gateway}
                onChange={(e) =>
                    setGateway(e.target.value)
                }
                className="rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-yellow-400 focus:outline-none"
            >
                <option value="">
                    Select Payment Gateway
                </option>

                {gateways.map((gateway) => (
                    <option
                        key={gateway}
                        value={gateway}
                    >
                        {gateway}
                    </option>
                ))}
            </select>

        </div>
    </div>
</div>


{/* Booking Summary */}

<div className="mb-6 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md">

    <div className="border-b border-gray-100 bg-gradient-to-r from-black via-gray-900 to-black px-6 py-5">

        <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
            Live Preview
        </p>

        <h2 className="mt-1 text-xl font-bold text-white">
            Booking Summary
        </h2>

        <p className="mt-1 text-sm text-gray-400">
            Updates automatically while entering booking details
        </p>

    </div>

    <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-gray-500">Customer</p>
            <h3 className="font-semibold text-gray-900">
                {customerName || "-"}
            </h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-gray-500">Route</p>
            <h3 className="font-semibold text-gray-900">
                {source && destination
                    ? `${source} → ${destination}`
                    : "-"}
            </h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-gray-500">Vehicle</p>
            <h3 className="font-semibold text-gray-900">
                {carType || "-"}
            </h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-gray-500">Amount</p>
            <h3 className="font-semibold text-green-600">
                ₹{amount || 0}
            </h3>
        </div>

    </div>

</div>

{/* Action Bar */}

<div className="sticky bottom-4 mt-10">
    <div className="flex flex-col gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-2xl lg:flex-row lg:items-center lg:justify-between">

        <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-600">
                Booking Actions
            </p>

            <h3 className="mt-1 text-xl font-bold text-gray-900">
                Ready To Create Booking
            </h3>

            <p className="mt-1 text-sm text-gray-500">
                Verify details and create booking.
            </p>
        </div>

        <button
            onClick={handleSaveBooking}
            className="rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 px-8 py-3 font-semibold text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            Create Booking
        </button>

    </div>
</div>

</div>
);
}

export default AddBooking;    