
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function AdminSidebar({ sidebarOpen, setSidebarOpen }) {

  const navigate = useNavigate();
  const location = useLocation();

  const [openMenu, setOpenMenu] = useState("catalog");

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


  // Check whether current route belongs to a parent menu
  const isChildActive = (item) => {
    if (!item.children) return false;

    return item.children.some(
      (child) => location.pathname === child.path
    );
  };


  const handleMenuClick = (item) => {

    if (item.children) {

      setOpenMenu(
        openMenu === item.key
          ? null
          : item.key
      );

      return;
    }

    navigate(item.path);
  };


  const handleChildClick = (child) => {
    navigate(child.path);
  };


  return (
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

            <strong>
              EventPro
            </strong>

            <span>
              Admin Panel
            </span>

          </div>
        )}

      </div>


      {/* NAVIGATION */}

      <div className="sidebar-scroll">

        <p className="menu-label">
          {sidebarOpen && "MAIN MENU"}
        </p>


        {menuItems.map((item) => {

          const active =
            location.pathname === item.path ||
            isChildActive(item);

          const submenuOpen =
            openMenu === item.key &&
            item.children;

          return (
            <div key={item.key}>

              {/* MAIN MENU */}

              <button
                className={`admin-menu-item ${
                  active ? "active" : ""
                }`}
                onClick={() =>
                  handleMenuClick(item)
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
                      <span
                        className={`menu-arrow ${
                          submenuOpen
                            ? "rotate"
                            : ""
                        }`}
                      >
                        ›
                      </span>
                    )}

                  </>
                )}

              </button>


              {/* SUBMENU */}

              {item.children &&
                sidebarOpen &&
                submenuOpen && (

                  <div className="submenu">

                    {item.children.map(
                      (child) => (

                        <button
                          key={child.path}
                          className={
                            location.pathname ===
                            child.path
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            handleChildClick(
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
          );
        })}

      </div>


      {/* BOTTOM */}

      <div className="sidebar-bottom">

        <button
          className="admin-menu-item"
          onClick={() =>
            navigate("/admin/settings")
          }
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
          onClick={() =>
            navigate("/admin/login")
          }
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
  );
}

export default AdminSidebar;

