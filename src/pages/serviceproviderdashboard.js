import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/serviceproviderdashboard.css";

function ServiceProviderDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const [search, setSearch] = useState("");

  // ==============================
  // SERVICE DATA
  // ==============================

  const services = [
    {
      id: 1,
      name: "Wedding Photography",
      category: "Photography",
      price: 25000,
      bookings: 12,
      status: "Active",
    },
    {
      id: 2,
      name: "Pre-Wedding Photography",
      category: "Photography",
      price: 15000,
      bookings: 8,
      status: "Active",
    },
    {
      id: 3,
      name: "Wedding Videography",
      category: "Videography",
      price: 30000,
      bookings: 6,
      status: "Active",
    },
    {
      id: 4,
      name: "Drone Shoot",
      category: "Photography",
      price: 8000,
      bookings: 4,
      status: "Inactive",
    },
    {
      id: 5,
      name: "Birthday Photography",
      category: "Photography",
      price: 12000,
      bookings: 5,
      status: "Active",
    },
  ];

  // ==============================
  // BOOKING DATA
  // ==============================

  const bookings = [
    {
      id: "#BK-10245",
      customer: "Rahul Patel",
      event: "Wedding",
      service: "Wedding Photography",
      date: "12 Aug 2026",
      amount: 25000,
      status: "Pending",
    },
    {
      id: "#BK-10244",
      customer: "Priya Shah",
      event: "Birthday",
      service: "Birthday Photography",
      date: "15 Aug 2026",
      amount: 12000,
      status: "Accepted",
    },
    {
      id: "#BK-10243",
      customer: "Amit Desai",
      event: "Engagement",
      service: "Wedding Videography",
      date: "18 Aug 2026",
      amount: 30000,
      status: "Accepted",
    },
    {
      id: "#BK-10242",
      customer: "Neha Mehta",
      event: "Wedding",
      service: "Pre-Wedding Photography",
      date: "20 Aug 2026",
      amount: 15000,
      status: "Completed",
    },
  ];

  // ==============================
  // REQUEST DATA
  // ==============================

  const requests = [
    {
      id: "#REQ-101",
      customer: "Rahul Patel",
      service: "Wedding Photography",
      event: "Wedding",
      date: "22 Aug 2026",
      amount: 25000,
      status: "Pending",
    },
    {
      id: "#REQ-102",
      customer: "Priya Shah",
      service: "Birthday Photography",
      event: "Birthday",
      date: "25 Aug 2026",
      amount: 12000,
      status: "Pending",
    },
    {
      id: "#REQ-103",
      customer: "Amit Patel",
      service: "Wedding Videography",
      event: "Wedding",
      date: "28 Aug 2026",
      amount: 30000,
      status: "Accepted",
    },
  ];

  // ==============================
  // NAVIGATION
  // ==============================

  const menuItems = [
    {
      key: "dashboard",
      title: "Dashboard",
      icon: "▦",
      path: "/provider/dashboard",
    },
    {
      key: "services",
      title: "My Services",
      icon: "🛠",
      path: "/provider/services",
    },
    {
      key: "requests",
      title: "Service Requests",
      icon: "◷",
      path: "/provider/requests",
    },
    {
      key: "bookings",
      title: "Bookings",
      icon: "▥",
      path: "/provider/bookings",
    },
    {
      key: "earnings",
      title: "Earnings",
      icon: "₹",
      path: "/provider/earnings",
    },
    {
      key: "payments",
      title: "Payment History",
      icon: "▤",
      path: "/provider/payments",
    },
  ];

  const handleNavigation = (item) => {
    setActiveMenu(item.key);

    if (item.path === "/provider/dashboard") {
      navigate("/provider/dashboard");
    } else {
      navigate(item.path);
    }
  };

  // ==============================
  // SEARCH
  // ==============================

  const filteredServices = services.filter((service) =>
    service.name
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    service.category
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="provider-layout">

      {/* =================================
          SIDEBAR
      ================================= */}

      <aside
        className={`provider-sidebar ${
          sidebarOpen ? "open" : "collapsed"
        }`}
      >

        {/* LOGO */}

        <div className="provider-logo">

          <div className="provider-logo-icon">
            EP
          </div>

          {sidebarOpen && (
            <div className="provider-logo-text">
              <strong>EventPro</strong>
              <span>Service Provider</span>
            </div>
          )}

        </div>


        {/* MENU */}

        <div className="provider-sidebar-menu">

          {sidebarOpen && (
            <p className="provider-menu-heading">
              PROVIDER MENU
            </p>
          )}

          {menuItems.map((item) => (

            <button
              key={item.key}
              className={`provider-menu-item ${
                activeMenu === item.key
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleNavigation(item)
              }
            >

              <span className="provider-menu-icon">
                {item.icon}
              </span>

              {sidebarOpen && (
                <span>
                  {item.title}
                </span>
              )}

            </button>

          ))}

        </div>


        {/* SIDEBAR BOTTOM */}

        <div className="provider-sidebar-bottom">

          <button
            className="provider-menu-item"
            onClick={() =>
              navigate("/provider/settings")
            }
          >
            <span className="provider-menu-icon">
              ⚙
            </span>

            {sidebarOpen && (
              <span>
                Account Settings
              </span>
            )}
          </button>


          <button
            className="provider-menu-item provider-logout"
            onClick={() =>
              navigate("/login")
            }
          >
            <span className="provider-menu-icon">
              ⇥
            </span>

            {sidebarOpen && (
              <span>
                Logout
              </span>
            )}
          </button>

        </div>

      </aside>


      {/* =================================
          MAIN
      ================================= */}

      <main
        className={`provider-main ${
          sidebarOpen ? "" : "expanded"
        }`}
      >

        {/* HEADER */}

        <header className="provider-header">

          <div className="provider-header-left">

            <button
              className="sidebar-toggle"
              onClick={() =>
                setSidebarOpen(!sidebarOpen)
              }
            >
              ☰
            </button>

            <div>
              <h1>
                Service Provider Dashboard
              </h1>

              <p>
                Manage your services, bookings and earnings
              </p>
            </div>

          </div>


          <div className="provider-header-right">

            <button className="notification-button">
              🔔
              <span>4</span>
            </button>

            <div className="provider-profile">

              <div className="provider-avatar">
                SP
              </div>

              <div className="provider-profile-info">

                <strong>
                  Service Provider
                </strong>

                <small>
                  Service Provider
                </small>

              </div>

              <span>
                ▾
              </span>

            </div>

          </div>

        </header>


        {/* =================================
            CONTENT
        ================================= */}

        <section className="provider-content">

          {/* WELCOME */}

          <div className="provider-welcome">

            <div>

              <span>
                PROVIDER PORTAL
              </span>

              <h2>
                Welcome back! 👋
              </h2>

              <p>
                Manage your services and grow your business.
              </p>

            </div>

            <button
              onClick={() =>
                navigate("/provider/services")
              }
            >
              Manage Services →
            </button>

          </div>


          {/* =================================
              STATISTICS
          ================================= */}

          <div className="provider-stats">

            <div className="stat-card">

              <div className="stat-icon">
                🛠
              </div>

              <p>
                My Services
              </p>

              <h2>
                8
              </h2>

              <span className="stat-positive">
                6 Active
              </span>

            </div>


            <div className="stat-card">

              <div className="stat-icon">
                ▥
              </div>

              <p>
                Active Bookings
              </p>

              <h2>
                24
              </h2>

              <span className="stat-positive">
                +8.4%
              </span>

            </div>


            <div className="stat-card">

              <div className="stat-icon">
                ◷
              </div>

              <p>
                Pending Requests
              </p>

              <h2>
                5
              </h2>

              <span className="stat-warning">
                Needs attention
              </span>

            </div>


            <div className="stat-card">

              <div className="stat-icon">
                ₹
              </div>

              <p>
                Total Earnings
              </p>

              <h2>
                ₹1.82L
              </h2>

              <span className="stat-positive">
                +12.8%
              </span>

            </div>

          </div>


          {/* =================================
              MY SERVICES
          ================================= */}

          <div className="provider-card">

            <div className="card-header">

              <div>
                <h3>
                  My Services
                </h3>

                <p>
                  Services available for customized packages
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() =>
                  navigate("/provider/services")
                }
              >
                + Add Service
              </button>

            </div>


            {/* SEARCH */}

            <div className="service-toolbar">

              <div className="search-box">

                <span>
                  🔍
                </span>

                <input
                  type="text"
                  placeholder="Search services..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />

              </div>

              <select>
                <option>
                  All Categories
                </option>

                <option>
                  Photography
                </option>

                <option>
                  Videography
                </option>

                <option>
                  Decoration
                </option>

                <option>
                  Music
                </option>

              </select>

              <select>
                <option>
                  All Status
                </option>

                <option>
                  Active
                </option>

                <option>
                  Inactive
                </option>
              </select>

            </div>


            {/* SERVICE TABLE */}

            <div className="table-wrapper">

              <table className="provider-table">

                <thead>

                  <tr>

                    <th>
                      Service
                    </th>

                    <th>
                      Category
                    </th>

                    <th>
                      Price
                    </th>

                    <th>
                      Bookings
                    </th>

                    <th>
                      Status
                    </th>

                    <th>
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredServices.map(
                    (service) => (

                      <tr key={service.id}>

                        <td>

                          <div className="service-name">

                            <div className="service-icon">
                              🛠
                            </div>

                            <div>

                              <strong>
                                {service.name}
                              </strong>

                              <small>
                                Service #{service.id}
                              </small>

                            </div>

                          </div>

                        </td>


                        <td>
                          {service.category}
                        </td>


                        <td>
                          <strong>
                            ₹
                            {service.price.toLocaleString(
                              "en-IN"
                            )}
                          </strong>
                        </td>


                        <td>
                          {service.bookings}
                        </td>


                        <td>

                          <span
                            className={`status ${
                              service.status.toLowerCase()
                            }`}
                          >
                            {service.status}
                          </span>

                        </td>


                        <td>

                          <div className="action-buttons">

                            <button
                              title="Edit"
                              onClick={() =>
                                alert(
                                  `Edit ${service.name}`
                                )
                              }
                            >
                              ✏
                            </button>

                            <button
                              title="View"
                              onClick={() =>
                                alert(
                                  `View ${service.name}`
                                )
                              }
                            >
                              👁
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>


          {/* =================================
              BOTTOM GRID
          ================================= */}

          <div className="provider-bottom-grid">


            {/* RECENT REQUESTS */}

            <div className="provider-card">

              <div className="card-header">

                <div>
                  <h3>
                    Service Requests
                  </h3>

                  <p>
                    Customers requesting your services
                  </p>
                </div>

                <button
                  className="view-button"
                  onClick={() =>
                    navigate(
                      "/provider/requests"
                    )
                  }
                >
                  View All
                </button>

              </div>


              <div className="request-list">

                {requests.map((request) => (

                  <div
                    className="request-item"
                    key={request.id}
                  >

                    <div className="request-avatar">
                      {request.customer.charAt(0)}
                    </div>

                    <div className="request-info">

                      <strong>
                        {request.customer}
                      </strong>

                      <span>
                        {request.service}
                      </span>

                      <small>
                        {request.date}
                      </small>

                    </div>

                    <div className="request-right">

                      <strong>
                        ₹
                        {request.amount.toLocaleString(
                          "en-IN"
                        )}
                      </strong>

                      <span
                        className={`status ${
                          request.status.toLowerCase()
                        }`}
                      >
                        {request.status}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            </div>


            {/* EARNINGS */}

            <div className="provider-card">

              <div className="card-header">

                <div>
                  <h3>
                    Earnings
                  </h3>

                  <p>
                    Current month earnings
                  </p>
                </div>

                <button
                  className="view-button"
                  onClick={() =>
                    navigate(
                      "/provider/earnings"
                    )
                  }
                >
                  Details
                </button>

              </div>


              <div className="earnings-content">

                <div className="total-earnings">

                  <span>
                    Total Earnings
                  </span>

                  <h2>
                    ₹1,82,500
                  </h2>

                  <small>
                    ↑ 12.8% compared to last month
                  </small>

                </div>


                <div className="earning-row">

                  <span>
                    Photography
                  </span>

                  <strong>
                    ₹92,500
                  </strong>

                </div>


                <div className="earning-row">

                  <span>
                    Videography
                  </span>

                  <strong>
                    ₹55,000
                  </strong>

                </div>


                <div className="earning-row">

                  <span>
                    Other Services
                  </span>

                  <strong>
                    ₹35,000
                  </strong>

                </div>

              </div>

            </div>

          </div>


          {/* =================================
              RECENT BOOKINGS
          ================================= */}

          <div className="provider-card">

            <div className="card-header">

              <div>

                <h3>
                  Recent Bookings
                </h3>

                <p>
                  Latest bookings for your services
                </p>

              </div>

              <button
                className="view-button"
                onClick={() =>
                  navigate(
                    "/provider/bookings"
                  )
                }
              >
                View All
              </button>

            </div>


            <div className="table-wrapper">

              <table className="provider-table">

                <thead>

                  <tr>

                    <th>
                      Booking ID
                    </th>

                    <th>
                      Customer
                    </th>

                    <th>
                      Event
                    </th>

                    <th>
                      Service
                    </th>

                    <th>
                      Date
                    </th>

                    <th>
                      Amount
                    </th>

                    <th>
                      Status
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {bookings.map(
                    (booking) => (

                      <tr key={booking.id}>

                        <td className="booking-id">
                          {booking.id}
                        </td>

                        <td>

                          <div className="customer">

                            <div className="customer-avatar">
                              {booking.customer.charAt(0)}
                            </div>

                            {booking.customer}

                          </div>

                        </td>

                        <td>
                          {booking.event}
                        </td>

                        <td>
                          {booking.service}
                        </td>

                        <td>
                          {booking.date}
                        </td>

                        <td>
                          <strong>
                            ₹
                            {booking.amount.toLocaleString(
                              "en-IN"
                            )}
                          </strong>
                        </td>

                        <td>

                          <span
                            className={`status ${
                              booking.status.toLowerCase()
                            }`}
                          >
                            {booking.status}
                          </span>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default ServiceProviderDashboard;