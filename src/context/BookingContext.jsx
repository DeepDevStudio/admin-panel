import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const BookingContext = createContext();

const defaultBookings = [
  {
    id: "GMC-2026-0001",

    date: "01 Jun 2026",

    customer: "Rahul Sharma",
    phone: "9876543210",
    email: "rahul@gmail.com",
    passengers: "2",

    route: "Delhi → Agra",

    amount: "₹4500",

    carType: "Sedan",
    bookingDate: "2026-06-01",
    bookingTime: "10:30",
    noOfDays: "1",

    tripType: "One Way",
    leadSource: "Website",

    vendor: "",
    driver: "",
    vehicleNumber: "",

    vendorRate: 0,
    fuel: 0,
    driverDA: 0,
    otherExpenses: 0,

  
    status: "Booking Created",

    invoiceNumber: "INV-001",

    profit: "₹0",
    vendorAssigned: false,
driverAssigned: false,
vehicleAssigned: false,
paymentReceived: false,
  },
];

export function BookingProvider({
  children,
}) {
  
 const [bookings, setBookings] =
  useState([]);

useEffect(() => {
  fetchBookings();
}, []);

const fetchBookings = async () => {
  try {
    const response = await fetch(
  "http://127.0.0.1:5000/api/bookings"
    );

    const data = await response.json();

    setBookings(data);
  } catch (error) {
    console.error(error);
  }
};

  const addBooking = async (booking) => {
  try {
    await fetch(
      "http://127.0.0.1:5000/api/bookings",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          booking_id: booking.id,
          customer_name:
            booking.customer,
          phone: booking.phone,
          email: booking.email,
          route: booking.route,
          amount:
            booking.amount.replace(
              "₹",
              ""
            ),
          car_type:
            booking.carType,
        }),
      }
    );

    await fetchBookings();
  } catch (error) {
    console.error(error);
  }
};

  const deleteBooking = (id) => {
    setBookings((prev) =>
      prev.filter(
        (booking) => booking.id !== id
      )
    );
  };

 const updateBooking = async (
  id,
  updatedBooking
) => {
  try {
    const booking = bookings.find(
      (b) => b.id === id
    );

    if (!booking) return;

    await fetch(
      `http://localhost:5000/api/bookings/${booking.dbId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          customer_name:
            booking.customer,
          phone: booking.phone,
          email: booking.email,
          route: booking.route,
          amount:
            booking.amount.replace(
              "₹",
              ""
            ),
          car_type:
            booking.carType,

          trip_status:
            updatedBooking.status ||
            booking.status,

          vendor:
            updatedBooking.vendor ||
            booking.vendor,

          driver:
            updatedBooking.driver ||
            booking.driver,

          vehicle_number:
            updatedBooking.vehicleNumber ||
            booking.vehicleNumber,
        }),
      }
    );

    await fetchBookings();
  } catch (error) {
    console.error(error);
  }
};

  const getBookingById = (id) => {
    return bookings.find(
      (booking) => booking.id === id
    );
  };
const clearBookings = () => {
  setBookings([]);
};

  return (
    <BookingContext.Provider
      value={{
        bookings,
        addBooking,
        deleteBooking,
        updateBooking,
        getBookingById,
        clearBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  return useContext(BookingContext);
}