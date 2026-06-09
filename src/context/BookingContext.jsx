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
    useState(() => {
      const savedBookings =
        localStorage.getItem("bookings");

      try {
        return savedBookings
          ? JSON.parse(savedBookings)
          : defaultBookings;
      } catch {
        return defaultBookings;
      }
    });

  useEffect(() => {
    localStorage.setItem(
      "bookings",
      JSON.stringify(bookings)
    );
  }, [bookings]);

  const addBooking = (booking) => {
    setBookings((prev) => [
      ...prev,
      booking,
    ]);
  };

  const deleteBooking = (id) => {
    setBookings((prev) =>
      prev.filter(
        (booking) => booking.id !== id
      )
    );
  };

  const updateBooking = (
    id,
    updatedBooking
  ) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id
          ? {
            ...booking,
            ...updatedBooking,
          }
          : booking
      )
    );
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