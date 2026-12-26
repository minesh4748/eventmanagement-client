
import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import "../css/admindashboard.css";

function AdminLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] =
    useState(true);

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}

      <AdminSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />


      {/* MAIN */}

      <main
        className={`admin-main ${
          sidebarOpen
            ? ""
            : "expanded"
        }`}
      >

        {/* HEADER */}

        <header className="admin-header">

          <div className="header-left">

            <button
              className="sidebar-toggle"
              onClick={() =>
                setSidebarOpen(
                  !sidebarOpen
                )
              }
            >
              ☰
            </button>

            <div>
              <h1>
                EventPro Admin
              </h1>

              <p>
                Manage your event platform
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

                <strong>
                  Administrator
                </strong>

                <span>
                  Super Admin
                </span>

              </div>

              <span className="profile-arrow">
                ▾
              </span>

            </div>

          </div>

        </header>


        {/* PAGE CONTENT */}

        {children}

      </main>

    </div>
  );
}

export default AdminLayout;

