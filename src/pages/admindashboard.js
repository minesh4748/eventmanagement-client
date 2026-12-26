import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/admindashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const menuItems = [
    {
      title: "Dashboard",
      icon: "▦",
      path: "/admindashboard",
      key: "dashboard",
    },

    {
      title: "Content & Catalog",
      icon: "▤",
      key: "catalog",
      children: [
        {
          title: "Event Categories",
          path: "/admin/categories",
        },
        {
          title: "Event Types",
          path: "/admin/event-types",
        },
        {
          title: "Image Library",
          path: "/admin/image-library",
        },
      ],
    },

    {
      title: "Packages",
      icon: "▣",
      path: "/admin/packages",
      key: "packages",
    },

    {
      title: "Themes",
      icon: "◈",
      path: "/admin/themes",
      key: "themes",
    },

    {
      title: "Services",
      icon: "◇",
      path: "/admin/services",
      key: "services",
    },

    {
      title: "Venues",
      icon: "⌂",
      path: "/admin/venues",
      key: "venues",
    },

    {
      title: "Users & Roles",
      icon: "♙",
      path: "/admin/users",
      key: "users",
    },

    {
      title: "Enquiries",
      icon: "✉",
      path: "/admin/enquiries",
      key: "enquiries",
    },

    {
      title: "Bookings",
      icon: "▥",
      path: "/admin/bookings",
      key: "bookings",
    },

    {
      title: "Booking Details",
      icon: "☷",
      path: "/admin/booking-details",
      key: "booking-details",
    },

    {
      title: "Cancellations & Refunds",
      icon: "↩",
      path: "/admin/cancellations",
      key: "cancellations",
    },

    {
      title: "Payments",
      icon: "₹",
      key: "payments",
      children: [
        {
          title: "Payment Details",
          path: "/admin/payment-details",
        },
        {
          title: "Payment History",
          path: "/admin/payment-history",
        },
        {
          title: "Payment Gateway",
          path: "/admin/payment-gateway",
        },
      ],
    },

    {
      title: "Financial Reports",
      icon: "▤",
      path: "/admin/financial-reports",
      key: "financial-reports",
    },
  ];

  const stats = [
    {
      title: "Total Bookings",
      value: "1,248",
      change: "+12.5%",
      icon: "▥",
    },
    {
      title: "Total Revenue",
      value: "₹18.42L",
      change: "+8.2%",
      icon: "₹",
    },
    {
      title: "Active Users",
      value: "3,842",
      change: "+15.4%",
      icon: "♙",
    },
    {
      title: "Pending Enquiries",
      value: "36",
      change: "-4.3%",
      icon: "✉",
    },
  ];

  const recentBookings = [
    {
      id: "#EVT-10245",
      customer: "Rahul Patel",
      event: "Wedding",
      venue: "Royal Palace",
      date: "12 Aug 2026",
      amount: "₹85,000",
      status: "Confirmed",
    },
    {
      id: "#EVT-10244",
      customer: "Priya Shah",
      event: "Birthday",
      venue: "Grand Celebration Hall",
      date: "15 Aug 2026",
      amount: "₹42,500",
      status: "Pending",
    },
    {
      id: "#EVT-10243",
      customer: "Amit Desai",
      event: "Corporate",
      venue: "Green Garden Resort",
      date: "18 Aug 2026",
      amount: "₹65,000",
      status: "Confirmed",
    },
    {
      id: "#EVT-10242",
      customer: "Neha Mehta",
      event: "Engagement",
      venue: "Royal Palace",
      date: "20 Aug 2026",
      amount: "₹55,000",
      status: "Cancelled",
    },
    {
      id: "#EVT-10241",
      customer: "Karan Patel",
      event: "Anniversary",
      venue: "Grand Celebration Hall",
      date: "22 Aug 2026",
      amount: "₹38,000",
      status: "Confirmed",
    },
  ];

  const enquiries = [
    {
      name: "Mihir Patel",
      subject: "Wedding Package",
      time: "10 min ago",
    },
    {
      name: "Riya Shah",
      subject: "Venue Availability",
      time: "32 min ago",
    },
    {
      name: "Dev Mehta",
      subject: "Payment Issue",
      time: "1 hour ago",
    },
    {
      name: "Hetal Desai",
      subject: "Custom Package",
      time: "2 hours ago",
    },
  ];

  const handleNavigation = (item) => {
    setActiveMenu(item.key);

    if (item.path) {
      navigate(item.path);
    }
  };

  const handleChildNavigation = (child) => {
    navigate(child.path);
  };

  return (
    <div className="admin-layout">

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside
        className={`admin-sidebar ${
          sidebarOpen ? "open" : "collapsed"
        }`}
      >

        {/* LOGO */}

        <div className="admin-logo">

          <div className="logo-icon">
            EP
          </div>

          {sidebarOpen && (
            <div className="logo-text">
              <strong>EventPro</strong>
              <span>Admin Panel</span>
            </div>
          )}

        </div>


        {/* NAVIGATION */}

        <div className="sidebar-scroll">

          <p className="menu-label">
            {sidebarOpen && "MAIN MENU"}
          </p>

          {menuItems.map((item) => (

            <div key={item.key}>

              <button
                className={`admin-menu-item ${
                  activeMenu === item.key
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handleNavigation(item)
                }
              >

                <span className="menu-icon">
                  {item.icon}
                </span>

                {sidebarOpen && (
                  <>
                    <span className="menu-title">
                      {item.title}
                    </span>

                    {item.children && (
                      <span className="menu-arrow">
                        ›
                      </span>
                    )}
                  </>
                )}

              </button>


              {/* CHILDREN */}

              {item.children &&
                sidebarOpen &&
                activeMenu === item.key && (

                <div className="submenu">

                  {item.children.map(
                    (child) => (

                      <button
                        key={child.path}
                        onClick={() =>
                          handleChildNavigation(
                            child
                          )
                        }
                      >
                        {child.title}
                      </button>

                    )
                  )}

                </div>

              )}

            </div>

          ))}

        </div>


        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <button
            className="admin-menu-item"
            onClick={() => navigate("/admin/settings")}
          >
            <span className="menu-icon">
              ⚙
            </span>

            {sidebarOpen && (
              <span className="menu-title">
                Settings
              </span>
            )}
          </button>

          <button
            className="admin-menu-item logout"
            onClick={() => navigate("/admin/login")}
          >
            <span className="menu-icon">
              ⇥
            </span>

            {sidebarOpen && (
              <span className="menu-title">
                Logout
              </span>
            )}
          </button>

        </div>

      </aside>


      {/* =========================
          MAIN AREA
      ========================= */}

      <main
        className={`admin-main ${
          sidebarOpen ? "" : "expanded"
        }`}
      >

        {/* HEADER */}

        <header className="admin-header">

          <div className="header-left">

            <button
              className="sidebar-toggle"
              onClick={() =>
                setSidebarOpen(!sidebarOpen)
              }
            >
              ☰
            </button>

            <div>
              <h1>Dashboard</h1>

              <p>
                Welcome back, Admin
              </p>
            </div>

          </div>


          <div className="header-right">

            <button className="notification-button">
              🔔
              <span>3</span>
            </button>

            <div className="admin-profile">

              <div className="profile-avatar">
                A
              </div>

              <div className="profile-info">
                <strong>Administrator</strong>
                <span>Super Admin</span>
              </div>

              <span className="profile-arrow">
                ▾
              </span>

            </div>

          </div>

        </header>


        {/* =========================
            DASHBOARD CONTENT
        ========================= */}

        <section className="dashboard-content">

          {/* WELCOME */}

          <div className="welcome-card">

            <div>

              <h2>
                Welcome to EventPro 👋
              </h2>

              <p>
                Manage your event planning and booking
                system from one place.
              </p>

            </div>

            <button
              onClick={() =>
                navigate("/admin/bookings")
              }
            >
              View Bookings →
            </button>

          </div>


          {/* STATS */}

          <div className="stats-grid">

            {stats.map((stat) => (

              <div
                className="stat-card"
                key={stat.title}
              >

                <div className="stat-top">

                  <div className="stat-icon">
                    {stat.icon}
                  </div>

                  <span
                    className={`stat-change ${
                      stat.change.startsWith("-")
                        ? "negative"
                        : ""
                    }`}
                  >
                    {stat.change}
                  </span>

                </div>

                <p>{stat.title}</p>

                <h3>{stat.value}</h3>

              </div>

            ))}

          </div>


          {/* MAIN GRID */}

          <div className="dashboard-grid">

            {/* BOOKINGS */}

            <div className="dashboard-card booking-card">

              <div className="card-header">

                <div>
                  <h3>Recent Bookings</h3>
                  <p>
                    Latest event bookings
                  </p>
                </div>

                <button
                  onClick={() =>
                    navigate("/admin/bookings")
                  }
                >
                  View All
                </button>

              </div>


              <div className="table-container">

                <table>

                  <thead>

                    <tr>
                      <th>Booking ID</th>
                      <th>Customer</th>
                      <th>Event</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>

                  </thead>

                  <tbody>

                    {recentBookings.map(
                      (booking) => (

                        <tr key={booking.id}>

                          <td className="booking-id">
                            {booking.id}
                          </td>

                          <td>
                            <div className="customer-cell">

                              <div className="customer-avatar">
                                {booking.customer
                                  .charAt(0)}
                              </div>

                              <span>
                                {booking.customer}
                              </span>

                            </div>
                          </td>

                          <td>
                            {booking.event}
                          </td>

                          <td>
                            {booking.date}
                          </td>

                          <td className="amount">
                            {booking.amount}
                          </td>

                          <td>
                            <span
                              className={`status ${
                                booking.status
                                  .toLowerCase()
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


            {/* ENQUIRIES */}

            <div className="dashboard-card enquiries-card">

              <div className="card-header">

                <div>
                  <h3>Recent Enquiries</h3>
                  <p>
                    Customer enquiries
                  </p>
                </div>

                <button
                  onClick={() =>
                    navigate("/admin/enquiries")
                  }
                >
                  View All
                </button>

              </div>


              <div className="enquiry-list">

                {enquiries.map(
                  (enquiry, index) => (

                    <div
                      className="enquiry-item"
                      key={index}
                    >

                      <div className="enquiry-avatar">
                        {enquiry.name.charAt(0)}
                      </div>

                      <div className="enquiry-info">

                        <strong>
                          {enquiry.name}
                        </strong>

                        <span>
                          {enquiry.subject}
                        </span>

                      </div>

                      <small>
                        {enquiry.time}
                      </small>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>


          {/* QUICK ACTIONS */}

          <div className="dashboard-card quick-actions-card">

            <div className="card-header">

              <div>
                <h3>Quick Actions</h3>

                <p>
                  Frequently used admin functions
                </p>
              </div>

            </div>


            <div className="quick-actions">

              <button
                onClick={() =>
                  navigate("/admin/packages")
                }
              >
                <span>▣</span>
                <strong>Manage Packages</strong>
                <small>
                  Create and edit packages
                </small>
              </button>


              <button
                onClick={() =>
                  navigate("/admin/themes")
                }
              >
                <span>◈</span>
                <strong>Manage Themes</strong>
                <small>
                  Create event themes
                </small>
              </button>


              <button
                onClick={() =>
                  navigate("/admin/services")
                }
              >
                <span>◇</span>
                <strong>Manage Services</strong>
                <small>
                  Manage event services
                </small>
              </button>


              <button
                onClick={() =>
                  navigate("/admin/venues")
                }
              >
                <span>⌂</span>
                <strong>Manage Venues</strong>
                <small>
                  Add and edit venues
                </small>
              </button>


              <button
                onClick={() =>
                  navigate(
                    "/admin/payment-history"
                  )
                }
              >
                <span>₹</span>
                <strong>Payment History</strong>
                <small>
                  View payment records
                </small>
              </button>


              <button
                onClick={() =>
                  navigate(
                    "/admin/financial-reports"
                  )
                }
              >
                <span>▤</span>
                <strong>Financial Reports</strong>
                <small>
                  View financial reports
                </small>
              </button>

            </div>

          </div>


          {/* BOTTOM CARDS */}

          <div className="bottom-grid">

            <div className="dashboard-card">

              <div className="card-header">

                <div>
                  <h3>Booking Overview</h3>
                  <p>
                    Current booking status
                  </p>
                </div>

              </div>

              <div className="booking-overview">

                <div>
                  <span className="overview-number confirmed">
                    824
                  </span>
                  <p>Confirmed</p>
                </div>

                <div>
                  <span className="overview-number pending">
                    284
                  </span>
                  <p>Pending</p>
                </div>

                <div>
                  <span className="overview-number cancelled">
                    140
                  </span>
                  <p>Cancelled</p>
                </div>

              </div>

            </div>


            <div className="dashboard-card">

              <div className="card-header">

                <div>
                  <h3>Payment Summary</h3>
                  <p>
                    This month's payment activity
                  </p>
                </div>

                <button
                  onClick={() =>
                    navigate(
                      "/admin/payment-history"
                    )
                  }
                >
                  Details
                </button>

              </div>

              <div className="payment-summary">

                <div>
                  <span>
                    Cash Payments
                  </span>
                  <strong>
                    ₹4.25L
                  </strong>
                </div>

                <div>
                  <span>
                    UPI Payments
                  </span>
                  <strong>
                    ₹7.82L
                  </strong>
                </div>

                <div>
                  <span>
                    Online Payments
                  </span>
                  <strong>
                    ₹6.35L
                  </strong>
                </div>

              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;