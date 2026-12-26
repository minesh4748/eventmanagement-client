
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function Bookings() {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);


  /* =========================
     BOOKING DATA
  ========================= */

  const [bookings, setBookings] = useState([
    {
      id: "BK-1001",
      customer: "Rahul Patel",
      event: "Wedding",
      venue: "The Grand Palace",
      eventDate: "15 Sep 2026",
      amount: 250000,
      payment: "Paid",
      status: "Confirmed",
    },
    {
      id: "BK-1002",
      customer: "Priya Shah",
      event: "Birthday",
      venue: "Royal Garden",
      eventDate: "18 Sep 2026",
      amount: 75000,
      payment: "Paid",
      status: "Confirmed",
    },
    {
      id: "BK-1003",
      customer: "Amit Mehta",
      event: "Corporate",
      venue: "Skyline Convention Center",
      eventDate: "22 Sep 2026",
      amount: 180000,
      payment: "Pending",
      status: "Pending",
    },
    {
      id: "BK-1004",
      customer: "Neha Desai",
      event: "Engagement",
      venue: "Celebration Banquet",
      eventDate: "25 Sep 2026",
      amount: 95000,
      payment: "Paid",
      status: "Confirmed",
    },
    {
      id: "BK-1005",
      customer: "Karan Joshi",
      event: "Wedding",
      venue: "Lakeside Resort",
      eventDate: "28 Sep 2026",
      amount: 320000,
      payment: "Partial",
      status: "Confirmed",
    },
    {
      id: "BK-1006",
      customer: "Pooja Patel",
      event: "Birthday",
      venue: "Green Leaf Lawn",
      eventDate: "02 Oct 2026",
      amount: 65000,
      payment: "Paid",
      status: "Completed",
    },
    {
      id: "BK-1007",
      customer: "Vivek Shah",
      event: "Corporate",
      venue: "Elite Business Center",
      eventDate: "05 Oct 2026",
      amount: 120000,
      payment: "Pending",
      status: "Pending",
    },
    {
      id: "BK-1008",
      customer: "Riya Patel",
      event: "Anniversary",
      venue: "The Heritage Haveli",
      eventDate: "08 Oct 2026",
      amount: 110000,
      payment: "Refunded",
      status: "Cancelled",
    },
    {
      id: "BK-1009",
      customer: "Dhruv Mehta",
      event: "Wedding",
      venue: "Royal Garden",
      eventDate: "12 Oct 2026",
      amount: 210000,
      payment: "Paid",
      status: "Confirmed",
    },
    {
      id: "BK-1010",
      customer: "Anjali Shah",
      event: "Birthday",
      venue: "Celebration Banquet",
      eventDate: "15 Oct 2026",
      amount: 55000,
      payment: "Paid",
      status: "Completed",
    },
  ]);


  /* =========================
     PAGINATION
  ========================= */

  const itemsPerPage = 5;


  /* =========================
     SEARCH + FILTER
  ========================= */

  const filteredBookings = bookings.filter(
    (booking) => {

      const searchValue =
        search.toLowerCase();


      const matchesSearch =
        booking.id
          .toLowerCase()
          .includes(searchValue) ||

        booking.customer
          .toLowerCase()
          .includes(searchValue) ||

        booking.event
          .toLowerCase()
          .includes(searchValue) ||

        booking.venue
          .toLowerCase()
          .includes(searchValue);


      const matchesStatus =
        statusFilter === "All" ||
        booking.status === statusFilter;


      const matchesPayment =
        paymentFilter === "All" ||
        booking.payment === paymentFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesPayment
      );
    }
  );


  /* =========================
     PAGINATION CALCULATION
  ========================= */

  const totalPages = Math.ceil(
    filteredBookings.length /
      itemsPerPage
  );


  const startIndex =
    (currentPage - 1) *
    itemsPerPage;


  const currentBookings =
    filteredBookings.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  /* =========================
     STATUS CHANGE
  ========================= */

  const handleStatusChange = (
    id,
    newStatus
  ) => {

    setBookings(

      bookings.map((booking) =>

        booking.id === id
          ? {
              ...booking,
              status: newStatus,
            }
          : booking

      )

    );
  };


  /* =========================
     DELETE BOOKING
  ========================= */

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this booking?"
      )
    ) {

      setBookings(
        bookings.filter(
          (booking) =>
            booking.id !== id
        )
      );

    }
  };


  /* =========================
     PRICE FORMAT
  ========================= */

  const formatPrice = (price) => {

    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }
    ).format(price);

  };


  return (

    <AdminLayout>

      <section className="content-page">


        {/* =========================
            PAGE HEADER
        ========================= */}

        <div className="content-page-header">

          <div>

            <h1>
              Bookings
            </h1>

            <p>
              Manage event bookings,
              payments and booking status.
            </p>

          </div>


          <button
            className="primary-action-btn"
            onClick={() =>
              alert(
                "Open Create Booking form"
              )
            }
          >
            + Create Booking
          </button>

        </div>


        {/* =========================
            STAT CARDS
        ========================= */}

        <div className="content-stats">


          <div className="content-stat-card">

            <span>
              Total Bookings
            </span>

            <strong>
              {bookings.length}
            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Confirmed
            </span>

            <strong>

              {
                bookings.filter(
                  (booking) =>
                    booking.status ===
                    "Confirmed"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Pending
            </span>

            <strong>

              {
                bookings.filter(
                  (booking) =>
                    booking.status ===
                    "Pending"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Total Revenue
            </span>

            <strong>

              {formatPrice(
                bookings.reduce(
                  (total, booking) =>
                    total +
                    booking.amount,
                  0
                )
              )}

            </strong>

          </div>


        </div>


        {/* =========================
            MAIN CARD
        ========================= */}

        <div className="content-card">


          {/* =========================
              TOOLBAR
          ========================= */}

          <div className="content-toolbar">


            {/* SEARCH */}

            <div className="search-box">

              <span>
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search bookings..."
                value={search}
                onChange={(e) => {

                  setSearch(
                    e.target.value
                  );

                  setCurrentPage(1);

                }}
              />

            </div>


            {/* BOOKING STATUS */}

            <select
              value={statusFilter}
              onChange={(e) => {

                setStatusFilter(
                  e.target.value
                );

                setCurrentPage(1);

              }}
            >

              <option value="All">
                All Booking Status
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Confirmed">
                Confirmed
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Cancelled">
                Cancelled
              </option>

            </select>


            {/* PAYMENT STATUS */}

            <select
              value={paymentFilter}
              onChange={(e) => {

                setPaymentFilter(
                  e.target.value
                );

                setCurrentPage(1);

              }}
            >

              <option value="All">
                All Payment Status
              </option>

              <option value="Paid">
                Paid
              </option>

              <option value="Partial">
                Partial
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Refunded">
                Refunded
              </option>

            </select>


          </div>


          {/* =========================
              TABLE
          ========================= */}

          <div className="table-container">

            <table className="content-table">


              <thead>

                <tr>

                  <th>
                    Booking
                  </th>

                  <th>
                    Customer
                  </th>

                  <th>
                    Event
                  </th>

                  <th>
                    Venue
                  </th>

                  <th>
                    Event Date
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Payment
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>


              <tbody>


                {currentBookings.length > 0 ? (

                  currentBookings.map(
                    (booking) => (

                      <tr
                        key={booking.id}
                      >


                        {/* BOOKING ID */}

                        <td>

                          <strong className="booking-id">
                            {booking.id}
                          </strong>

                        </td>


                        {/* CUSTOMER */}

                        <td>

                          <div className="customer-name">

                            <div className="customer-avatar">
                              {booking.customer.charAt(
                                0
                              )}
                            </div>

                            <span>
                              {booking.customer}
                            </span>

                          </div>

                        </td>


                        {/* EVENT */}

                        <td>

                          <span className="category-badge">
                            {booking.event}
                          </span>

                        </td>


                        {/* VENUE */}

                        <td>
                          {booking.venue}
                        </td>


                        {/* EVENT DATE */}

                        <td>

                          <span className="booking-date">
                            {booking.eventDate}
                          </span>

                        </td>


                        {/* AMOUNT */}

                        <td>

                          <strong className="booking-price">
                            {formatPrice(
                              booking.amount
                            )}
                          </strong>

                        </td>


                        {/* PAYMENT */}

                        <td>

                          <span
                            className={`payment-badge ${
                              booking.payment.toLowerCase()
                            }`}
                          >
                            {booking.payment}
                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <select
                            className={`booking-status-select ${
                              booking.status.toLowerCase()
                            }`}
                            value={
                              booking.status
                            }
                            onChange={(e) =>
                              handleStatusChange(
                                booking.id,
                                e.target.value
                              )
                            }
                          >

                            <option value="Pending">
                              Pending
                            </option>

                            <option value="Confirmed">
                              Confirmed
                            </option>

                            <option value="Completed">
                              Completed
                            </option>

                            <option value="Cancelled">
                              Cancelled
                            </option>

                          </select>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="table-actions">


                            <button
                              className="view-btn"
                              title="View Booking"
                              onClick={() =>
                                alert(
                                  `View ${booking.id}`
                                )
                              }
                            >
                              👁
                            </button>


                            <button
                              className="edit-btn"
                              title="Edit Booking"
                              onClick={() =>
                                alert(
                                  `Edit ${booking.id}`
                                )
                              }
                            >
                              ✎
                            </button>


                            <button
                              className="delete-btn"
                              title="Delete Booking"
                              onClick={() =>
                                handleDelete(
                                  booking.id
                                )
                              }
                            >
                              🗑
                            </button>


                          </div>

                        </td>


                      </tr>

                    )

                  )

                ) : (

                  <tr>

                    <td
                      colSpan="9"
                      className="empty-state"
                    >
                      No bookings found.
                    </td>

                  </tr>

                )}


              </tbody>

            </table>

          </div>


          {/* =========================
              PAGINATION
          ========================= */}

          <div className="pagination">


            <span>

              Showing{" "}

              {filteredBookings.length ===
              0
                ? 0
                : startIndex + 1}

              -

              {Math.min(
                startIndex +
                  itemsPerPage,
                filteredBookings.length
              )}

              {" "}of{" "}

              {filteredBookings.length}

            </span>


            <div className="pagination-buttons">


              {/* PREVIOUS */}

              <button
                disabled={
                  currentPage === 1
                }
                onClick={() =>
                  setCurrentPage(
                    currentPage - 1
                  )
                }
              >
                ←
              </button>


              {/* PAGE NUMBERS */}

              {Array.from(
                {
                  length: totalPages,
                },
                (_, index) =>
                  index + 1
              ).map((page) => (

                <button
                  key={page}
                  className={
                    currentPage === page
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setCurrentPage(
                      page
                    )
                  }
                >
                  {page}
                </button>

              ))}


              {/* NEXT */}

              <button
                disabled={
                  currentPage ===
                    totalPages ||
                  totalPages === 0
                }
                onClick={() =>
                  setCurrentPage(
                    currentPage + 1
                  )
                }
              >
                →
              </button>


            </div>

          </div>


        </div>

      </section>

    </AdminLayout>

  );
}


export default Bookings;
