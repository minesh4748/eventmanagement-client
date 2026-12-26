import React, { useMemo, useState } from "react";
import "../css/userdashboard.css";
import CreateEvent from "./createEvent";
import { useNavigate } from "react-router-dom";

function UserDashBoard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("events");
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  // Search
  const [eventSearch, setEventSearch] = useState("");
  const [paymentSearch, setPaymentSearch] = useState("");

  // Filters
  const [eventStatus, setEventStatus] = useState("All");
  const [paymentStatus, setPaymentStatus] = useState("All");

  // Pagination
  const [eventPage, setEventPage] = useState(1);
  const [paymentPage, setPaymentPage] = useState(1);

  const eventsPerPage = 5;
  const paymentsPerPage = 5;

  // =====================================================
  // EVENTS DATA
  // =====================================================

  const events = [
    {
      id: "EVT1001",
      name: "Rahul & Priya Wedding",
      type: "Wedding",
      date: "25 Aug 2026",
      location: "Ahmedabad",
      amount: "₹25,000",
      status: "Upcoming",
    },
    {
      id: "EVT1002",
      name: "Birthday Celebration",
      type: "Birthday",
      date: "10 Sep 2026",
      location: "Anand",
      amount: "₹10,000",
      status: "Upcoming",
    },
    {
      id: "EVT1003",
      name: "Annual Corporate Meet",
      type: "Corporate",
      date: "18 Sep 2026",
      location: "Vadodara",
      amount: "₹35,000",
      status: "Upcoming",
    },
    {
      id: "EVT1004",
      name: "Amit & Neha Wedding",
      type: "Wedding",
      date: "25 Sep 2026",
      location: "Nadiad",
      amount: "₹20,000",
      status: "Completed",
    },
    {
      id: "EVT1005",
      name: "Riya's Birthday",
      type: "Birthday",
      date: "02 Oct 2026",
      location: "Ahmedabad",
      amount: "₹8,000",
      status: "Upcoming",
    },
    {
      id: "EVT1006",
      name: "25th Anniversary Celebration",
      type: "Anniversary",
      date: "15 Oct 2026",
      location: "Anand",
      amount: "₹15,000",
      status: "Upcoming",
    },
    {
      id: "EVT1007",
      name: "Karan & Meera Wedding",
      type: "Wedding",
      date: "22 Oct 2026",
      location: "Vadodara",
      amount: "₹30,000",
      status: "Completed",
    },
    {
      id: "EVT1008",
      name: "Business Conference",
      type: "Corporate",
      date: "05 Nov 2026",
      location: "Ahmedabad",
      amount: "₹40,000",
      status: "Upcoming",
    },
    {
      id: "EVT1009",
      name: "Birthday Party",
      type: "Birthday",
      date: "12 Nov 2026",
      location: "Nadiad",
      amount: "₹12,000",
      status: "Cancelled",
    },
  ];

  // =====================================================
  // PAYMENTS DATA
  // =====================================================

  const payments = [
    {
      id: "PAY1001",
      event: "Rahul & Priya Wedding",
      date: "05 Aug 2026",
      amount: "₹25,000",
      method: "UPI",
      status: "Paid",
    },
    {
      id: "PAY1002",
      event: "Birthday Celebration",
      date: "06 Aug 2026",
      amount: "₹10,000",
      method: "Card",
      status: "Paid",
    },
    {
      id: "PAY1003",
      event: "Annual Corporate Meet",
      date: "07 Aug 2026",
      amount: "₹35,000",
      method: "UPI",
      status: "Pending",
    },
    {
      id: "PAY1004",
      event: "Amit & Neha Wedding",
      date: "08 Aug 2026",
      amount: "₹20,000",
      method: "Card",
      status: "Paid",
    },
    {
      id: "PAY1005",
      event: "Riya's Birthday",
      date: "09 Aug 2026",
      amount: "₹8,000",
      method: "UPI",
      status: "Paid",
    },
    {
      id: "PAY1006",
      event: "25th Anniversary",
      date: "10 Aug 2026",
      amount: "₹15,000",
      method: "Card",
      status: "Pending",
    },
    {
      id: "PAY1007",
      event: "Karan & Meera Wedding",
      date: "11 Aug 2026",
      amount: "₹30,000",
      method: "UPI",
      status: "Paid",
    },
    {
      id: "PAY1008",
      event: "Business Conference",
      date: "12 Aug 2026",
      amount: "₹40,000",
      method: "Net Banking",
      status: "Paid",
    },
    {
      id: "PAY1009",
      event: "Birthday Party",
      date: "13 Aug 2026",
      amount: "₹12,000",
      method: "UPI",
      status: "Paid",
    },
    {
      id: "PAY1010",
      event: "Corporate Meet",
      date: "14 Aug 2026",
      amount: "₹22,000",
      method: "Card",
      status: "Pending",
    },
  ];

  // =====================================================
  // EVENT SEARCH + FILTER
  // =====================================================

  const filteredEvents = useMemo(() => {
    const search = eventSearch.toLowerCase().trim();

    return events.filter((event) => {
      const matchesSearch =
        event.id.toLowerCase().includes(search) ||
        event.name.toLowerCase().includes(search) ||
        event.type.toLowerCase().includes(search) ||
        event.location.toLowerCase().includes(search) ||
        event.date.toLowerCase().includes(search);

      const matchesStatus =
        eventStatus === "All" ||
        event.status === eventStatus;

      return matchesSearch && matchesStatus;
    });
  }, [eventSearch, eventStatus]);

  // =====================================================
  // PAYMENT SEARCH + FILTER
  // =====================================================

  const filteredPayments = useMemo(() => {
    const search = paymentSearch.toLowerCase().trim();

    return payments.filter((payment) => {
      const matchesSearch =
        payment.id.toLowerCase().includes(search) ||
        payment.event.toLowerCase().includes(search) ||
        payment.date.toLowerCase().includes(search) ||
        payment.amount.toLowerCase().includes(search) ||
        payment.method.toLowerCase().includes(search);

      const matchesStatus =
        paymentStatus === "All" ||
        payment.status === paymentStatus;

      return matchesSearch && matchesStatus;
    });
  }, [paymentSearch, paymentStatus]);

  // =====================================================
  // EVENT PAGINATION
  // =====================================================

  const totalEventPages = Math.max(
    1,
    Math.ceil(filteredEvents.length / eventsPerPage)
  );

  const eventStartIndex =
    (eventPage - 1) * eventsPerPage;

  const currentEvents = filteredEvents.slice(
    eventStartIndex,
    eventStartIndex + eventsPerPage
  );

  // =====================================================
  // PAYMENT PAGINATION
  // =====================================================

  const totalPaymentPages = Math.max(
    1,
    Math.ceil(filteredPayments.length / paymentsPerPage)
  );

  const paymentStartIndex =
    (paymentPage - 1) * paymentsPerPage;

  const currentPayments = filteredPayments.slice(
    paymentStartIndex,
    paymentStartIndex + paymentsPerPage
  );

  // =====================================================
  // SEARCH HANDLERS
  // =====================================================

  const handleEventSearch = (value) => {
    setEventSearch(value);
    setEventPage(1);
  };

  const handlePaymentSearch = (value) => {
    setPaymentSearch(value);
    setPaymentPage(1);
  };

  const handleEventStatus = (value) => {
    setEventStatus(value);
    setEventPage(1);
  };

  const handlePaymentStatus = (value) => {
    setPaymentStatus(value);
    setPaymentPage(1);
  };

  // =====================================================
  // TAB
  // =====================================================

  const changeTab = (tab) => {
    setActiveTab(tab);
  };

  // =====================================================
  // PAGINATION COMPONENT
  // =====================================================

  const Pagination = ({
    currentPage,
    totalPages,
    setPage,
  }) => {
    if (totalPages <= 1) {
      return null;
    }

    return (
      <div className="pagination">

        <button
          disabled={currentPage === 1}
          onClick={() => setPage(currentPage - 1)}
        >
          ← Previous
        </button>

        {Array.from(
          { length: totalPages },
          (_, index) => index + 1
        ).map((page) => (
          <button
            key={page}
            className={
              currentPage === page
                ? "pagination-active"
                : ""
            }
            onClick={() => setPage(page)}
          >
            {page}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setPage(currentPage + 1)}
        >
          Next →
        </button>

      </div>
    );
  };

  return (
    <div className="dashboard">

      {/* ================================================= */}
      {/* SIDEBAR */}
      {/* ================================================= */}

      <aside className="dashboard-sidebar">

        <div className="dashboard-logo">
          <h2>Event Management</h2>
        </div>

        <div className="user-info">

          <div className="user-avatar">
            U
          </div>

          <div>
            <h3>John Doe</h3>
            <p>john@example.com</p>
          </div>

        </div>

        <nav className="dashboard-nav">

          <button
            className={
              activeTab === "events"
                ? "active"
                : ""
            }
            onClick={() => changeTab("events")}
          >
            <span>📅</span>
            My Events
          </button>

          <button
            className={
              activeTab === "payments"
                ? "active"
                : ""
            }
            onClick={() => changeTab("payments")}
          >
            <span>💳</span>
            My Payments
          </button>

          <button
            className={
              activeTab === "settings"
                ? "active"
                : ""
            }
            onClick={() => changeTab("settings")}
          >
            <span>⚙️</span>
            Account Settings
          </button>

        </nav>

        <button className="logout-button">
          Logout
        </button>

      </aside>


      {/* ================================================= */}
      {/* MAIN */}
      {/* ================================================= */}

      <main className="dashboard-main">

        <header className="dashboard-header">

          <div>

            <h1>
              {activeTab === "events" &&
                "My Events"}

              {activeTab === "payments" &&
                "My Payments"}

              {activeTab === "settings" &&
                "Account Settings"}
            </h1>

            <p>
              Welcome back, John!
            </p>

          </div>

        </header>


        {/* ================================================= */}
        {/* MY EVENTS */}
        {/* ================================================= */}

        {activeTab === "events" && (

          <section className="dashboard-content">

            <div className="section-header">

              <div>
                <h2>My Events</h2>

                <p>
                  View and manage your events.
                </p>
              </div>

              <button className="create-event-button"
               onClick={() => navigate("/create-event")}>
                + Create Event
              </button>

            </div>


            {/* Search and Filter */}

            <div className="table-toolbar">

              <div className="search-box">

                <span>🔍</span>

                <input
                  type="text"
                  placeholder="Search events..."
                  value={eventSearch}
                  onChange={(e) =>
                    handleEventSearch(
                      e.target.value
                    )
                  }
                />

                {eventSearch && (
                  <button
                    className="clear-search"
                    onClick={() =>
                      handleEventSearch("")
                    }
                  >
                    ×
                  </button>
                )}

              </div>


              <select
                value={eventStatus}
                onChange={(e) =>
                  handleEventStatus(
                    e.target.value
                  )
                }
              >
                <option value="All">
                  All Status
                </option>

                <option value="Upcoming">
                  Upcoming
                </option>

                <option value="Completed">
                  Completed
                </option>

                <option value="Cancelled">
                  Cancelled
                </option>
              </select>

            </div>


            {/* Events Table */}

            <div className="table-container">

              <table>

                <thead>

                  <tr>
                    <th>Event ID</th>
                    <th>Event Name</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>

                </thead>

                <tbody>

                  {currentEvents.length > 0 ? (

                    currentEvents.map((event) => (

                      <tr key={event.id}>

                        <td>
                          #{event.id}
                        </td>

                        <td>
                          <strong>
                            {event.name}
                          </strong>
                        </td>

                        <td>
                          {event.type}
                        </td>

                        <td>
                          {event.date}
                        </td>

                        <td>
                          {event.location}
                        </td>

                        <td>
                          {event.amount}
                        </td>

                        <td>

                          <span
                            className={`status-badge ${event.status.toLowerCase()}`}
                          >
                            {event.status}
                          </span>

                        </td>

                        <td>

                          <button className="view-button">
                            View
                          </button>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan="8"
                        className="no-data"
                      >
                        No events found.
                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>


            {/* Event Pagination */}

            <div className="pagination-wrapper">

              <div className="pagination-info">

                {filteredEvents.length > 0
                  ? `Showing ${
                      eventStartIndex + 1
                    }-${Math.min(
                      eventStartIndex +
                        eventsPerPage,
                      filteredEvents.length
                    )} of ${
                      filteredEvents.length
                    } events`
                  : "Showing 0 events"}

              </div>

              <Pagination
                currentPage={eventPage}
                totalPages={totalEventPages}
                setPage={setEventPage}
              />

            </div>

          </section>
        )}


        {/* ================================================= */}
        {/* MY PAYMENTS */}
        {/* ================================================= */}

        {activeTab === "payments" && (

          <section className="dashboard-content">

            <div className="section-header">

              <div>

                <h2>My Payments</h2>

                <p>
                  View and manage your payment history.
                </p>

              </div>

            </div>


            {/* Payment Summary */}

            <div className="payment-summary">

              <div className="summary-card">
                <span>Total Paid</span>
                <h2>₹1,65,000</h2>
              </div>

              <div className="summary-card">
                <span>Pending</span>
                <h2>₹72,000</h2>
              </div>

              <div className="summary-card">
                <span>Transactions</span>
                <h2>{payments.length}</h2>
              </div>

            </div>


            {/* Search and Filter */}

            <div className="table-toolbar">

              <div className="search-box">

                <span>🔍</span>

                <input
                  type="text"
                  placeholder="Search payments..."
                  value={paymentSearch}
                  onChange={(e) =>
                    handlePaymentSearch(
                      e.target.value
                    )
                  }
                />

                {paymentSearch && (
                  <button
                    className="clear-search"
                    onClick={() =>
                      handlePaymentSearch("")
                    }
                  >
                    ×
                  </button>
                )}

              </div>


              <select
                value={paymentStatus}
                onChange={(e) =>
                  handlePaymentStatus(
                    e.target.value
                  )
                }
              >

                <option value="All">
                  All Status
                </option>

                <option value="Paid">
                  Paid
                </option>

                <option value="Pending">
                  Pending
                </option>

              </select>

            </div>


            {/* Payments Table */}

            <div className="table-container">

              <table>

                <thead>

                  <tr>
                    <th>Transaction ID</th>
                    <th>Event</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Payment Method</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>

                </thead>

                <tbody>

                  {currentPayments.length > 0 ? (

                    currentPayments.map(
                      (payment) => (

                        <tr key={payment.id}>

                          <td>
                            #{payment.id}
                          </td>

                          <td>
                            <strong>
                              {payment.event}
                            </strong>
                          </td>

                          <td>
                            {payment.date}
                          </td>

                          <td>
                            {payment.amount}
                          </td>

                          <td>
                            {payment.method}
                          </td>

                          <td>

                            <span
                              className={`status-badge ${payment.status.toLowerCase()}`}
                            >
                              {payment.status}
                            </span>

                          </td>

                          <td>

                            <button className="view-button">
                              Receipt
                            </button>

                          </td>

                        </tr>

                      )
                    )

                  ) : (

                    <tr>

                      <td
                        colSpan="7"
                        className="no-data"
                      >
                        No payments found.
                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>


            {/* Payment Pagination */}

            <div className="pagination-wrapper">

              <div className="pagination-info">

                {filteredPayments.length > 0
                  ? `Showing ${
                      paymentStartIndex + 1
                    }-${Math.min(
                      paymentStartIndex +
                        paymentsPerPage,
                      filteredPayments.length
                    )} of ${
                      filteredPayments.length
                    } payments`
                  : "Showing 0 payments"}

              </div>

              <Pagination
                currentPage={paymentPage}
                totalPages={totalPaymentPages}
                setPage={setPaymentPage}
              />

            </div>

          </section>
        )}


        {/* ================================================= */}
        {/* ACCOUNT SETTINGS */}
        {/* ================================================= */}

        {activeTab === "settings" && (

          <section className="dashboard-content">

            <div className="section-header">

              <div>

                <h2>Account Settings</h2>

                <p>
                  Manage your account information.
                </p>

              </div>

            </div>


            <div className="settings-card">

              <h3>Personal Information</h3>

              <div className="settings-form">

                <div className="form-field">

                  <label>Full Name</label>

                  <input
                    type="text"
                    defaultValue="John Doe"
                  />

                </div>

                <div className="form-field">

                  <label>Email</label>

                  <input
                    type="email"
                    defaultValue="john@example.com"
                  />

                </div>

                <div className="form-field">

                  <label>Phone Number</label>

                  <input
                    type="tel"
                    placeholder="Enter phone number"
                  />

                </div>

                <div className="form-field">

                  <label>City</label>

                  <input
                    type="text"
                    placeholder="Enter your city"
                  />

                </div>

              </div>

              <button className="save-button">
                Save Changes
              </button>

            </div>


            <div className="settings-card">

              <h3>Change Password</h3>

              <div className="settings-form">

                <div className="form-field">

                  <label>
                    Current Password
                  </label>

                  <input
                    type="password"
                    placeholder="Current password"
                  />

                </div>

                <div className="form-field">

                  <label>
                    New Password
                  </label>

                  <input
                    type="password"
                    placeholder="New password"
                  />

                </div>

                <div className="form-field">

                  <label>
                    Confirm Password
                  </label>

                  <input
                    type="password"
                    placeholder="Confirm password"
                  />

                </div>

              </div>

              <button className="save-button">
                Update Password
              </button>

            </div>

          </section>
        )}

      </main>

    </div>
  );
}

export default UserDashBoard;