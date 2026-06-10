const pool = require("../config/db");

const createBooking = async (req, res) => {
  try {
    const {
      booking_id,
      customer_name,
      phone,
      email,
      route,
      amount,
      car_type,
    } = req.body;

    const booking = await pool.query(
      `INSERT INTO bookings
      (booking_id, customer_name, phone, email, route, amount, car_type)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *`,
      [
        booking_id,
        customer_name,
        phone,
        email,
        route,
        amount,
        car_type,
      ]
    );

    res.status(201).json(booking.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Booking creation failed",
    });
  }
};

const getBookings = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM bookings ORDER BY id DESC"
    );

    const bookings = result.rows.map((booking) => ({
      id: booking.booking_id,
      dbId: booking.id,

      date: new Date(
        booking.booking_date
      ).toLocaleDateString(),

      customer: booking.customer_name,

      phone: booking.phone,
      email: booking.email,

      route: booking.route,

      amount: `₹${booking.amount}`,

      carType: booking.car_type,

      vendor: booking.vendor || "",
      driver: booking.driver || "",

      vehicleNumber:
        booking.vehicle_number || "",

      status: booking.trip_status,

      assignmentStatus:
        booking.vendor &&
        booking.driver &&
        booking.vehicle_number
          ? "Assigned"
          : "Pending",

      invoiceNumber: "-",

      profit: "₹0",
    }));

    res.json(bookings);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch bookings",
    });
  }
};


const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM bookings WHERE booking_id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const booking = result.rows[0];

    res.json({
      id: booking.booking_id,
      dbId: booking.id,

      date: new Date(
        booking.booking_date
      ).toLocaleDateString(),

      customer: booking.customer_name,

      phone: booking.phone,
      email: booking.email,

      route: booking.route,

      amount: `₹${booking.amount}`,

      carType: booking.car_type,

      vendor: booking.vendor || "",
      driver: booking.driver || "",

      vehicleNumber:
        booking.vehicle_number || "",

      status: booking.trip_status,

      assignmentStatus:
        booking.vendor &&
        booking.driver &&
        booking.vehicle_number
          ? "Assigned"
          : "Pending",

      invoiceNumber: "-",

      profit: "₹0",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch booking",
    });
  }
};

const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      customer_name,
      phone,
      email,
      route,
      amount,
      car_type,
      trip_status,
      vendor,
      driver,
      vehicle_number,
    } = req.body;

    const booking = await pool.query(
      `UPDATE bookings
       SET
       customer_name=$1,
       phone=$2,
       email=$3,
       route=$4,
       amount=$5,
       car_type=$6,
       trip_status=$7,
       vendor=$8,
       driver=$9,
       vehicle_number=$10
       WHERE id=$11
       RETURNING *`,
      [
        customer_name,
        phone,
        email,
        route,
        amount,
        car_type,
        trip_status,
        vendor,
        driver,
        vehicle_number,
        id,
      ]
    );

    // res.json(booking.rows[0]);
    if (booking.rows.length === 0) {
  return res.status(404).json({
    message: "Booking not found",
  });
}

res.json(booking.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Booking update failed",
    });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
};