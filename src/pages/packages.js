
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function Packages() {

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const [packageFilter, setPackageFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [currentPage, setCurrentPage] =
    useState(1);


  /* =========================
     PACKAGE DATA
  ========================= */

  const [packages, setPackages] = useState([
    {
      id: 1,
      name: "Royal Wedding",
      category: "Wedding",
      type: "Standard",
      price: 150000,
      services: 8,
      items: 12,
      bookings: 34,
      status: "Active",
    },

    {
      id: 2,
      name: "Premium Wedding",
      category: "Wedding",
      type: "Standard",
      price: 250000,
      services: 12,
      items: 18,
      bookings: 28,
      status: "Active",
    },

    {
      id: 3,
      name: "Birthday Celebration",
      category: "Birthday",
      type: "Standard",
      price: 45000,
      services: 5,
      items: 8,
      bookings: 42,
      status: "Active",
    },

    {
      id: 4,
      name: "Kids Birthday Special",
      category: "Birthday",
      type: "Standard",
      price: 35000,
      services: 4,
      items: 7,
      bookings: 31,
      status: "Active",
    },

    {
      id: 5,
      name: "Corporate Conference",
      category: "Corporate",
      type: "Standard",
      price: 85000,
      services: 7,
      items: 10,
      bookings: 19,
      status: "Active",
    },

    {
      id: 6,
      name: "Custom Wedding Package",
      category: "Wedding",
      type: "Customized",
      price: 180000,
      services: 10,
      items: 15,
      bookings: 16,
      status: "Active",
    },

    {
      id: 7,
      name: "Engagement Celebration",
      category: "Engagement",
      type: "Standard",
      price: 65000,
      services: 6,
      items: 9,
      bookings: 23,
      status: "Inactive",
    },

    {
      id: 8,
      name: "Premium Corporate",
      category: "Corporate",
      type: "Customized",
      price: 125000,
      services: 9,
      items: 14,
      bookings: 11,
      status: "Active",
    },
  ]);


  /* =========================
     PAGINATION
  ========================= */

  const itemsPerPage = 5;


  /* =========================
     SEARCH + FILTER
  ========================= */

  const filteredPackages = packages.filter(
    (pkg) => {

      const matchesSearch =
        pkg.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        pkg.category
          .toLowerCase()
          .includes(search.toLowerCase());


      const matchesCategory =
        categoryFilter === "All" ||
        pkg.category === categoryFilter;


      const matchesType =
        packageFilter === "All" ||
        pkg.type === packageFilter;


      const matchesStatus =
        statusFilter === "All" ||
        pkg.status === statusFilter;


      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        matchesStatus
      );
    }
  );


  /* =========================
     PAGINATION CALCULATION
  ========================= */

  const totalPages = Math.ceil(
    filteredPackages.length /
      itemsPerPage
  );


  const startIndex =
    (currentPage - 1) *
    itemsPerPage;


  const currentPackages =
    filteredPackages.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  /* =========================
     DELETE PACKAGE
  ========================= */

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this package?"
      )
    ) {

      setPackages(
        packages.filter(
          (pkg) => pkg.id !== id
        )
      );

    }
  };


  /* =========================
     STATUS CHANGE
  ========================= */

  const handleStatusChange = (id) => {

    setPackages(

      packages.map((pkg) =>

        pkg.id === id
          ? {
              ...pkg,

              status:
                pkg.status === "Active"
                  ? "Inactive"
                  : "Active",
            }

          : pkg

      )

    );
  };


  /* =========================
     FORMAT PRICE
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
              Packages
            </h1>

            <p>
              Create and manage standard and
              customized event packages.
            </p>

          </div>


          <button
            className="primary-action-btn"
            onClick={() =>
              alert(
                "Open Create Package form"
              )
            }
          >
            + Create Package
          </button>

        </div>


        {/* =========================
            STAT CARDS
        ========================= */}

        <div className="content-stats">


          <div className="content-stat-card">

            <span>
              Total Packages
            </span>

            <strong>
              {packages.length}
            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Active Packages
            </span>

            <strong>

              {
                packages.filter(
                  (pkg) =>
                    pkg.status === "Active"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Standard Packages
            </span>

            <strong>

              {
                packages.filter(
                  (pkg) =>
                    pkg.type === "Standard"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Customized Packages
            </span>

            <strong>

              {
                packages.filter(
                  (pkg) =>
                    pkg.type ===
                    "Customized"
                ).length
              }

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
                placeholder="Search packages..."
                value={search}
                onChange={(e) => {

                  setSearch(
                    e.target.value
                  );

                  setCurrentPage(1);

                }}
              />

            </div>


            {/* CATEGORY */}

            <select
              value={categoryFilter}
              onChange={(e) => {

                setCategoryFilter(
                  e.target.value
                );

                setCurrentPage(1);

              }}
            >

              <option value="All">
                All Categories
              </option>

              <option value="Wedding">
                Wedding
              </option>

              <option value="Birthday">
                Birthday
              </option>

              <option value="Corporate">
                Corporate
              </option>

              <option value="Engagement">
                Engagement
              </option>

              <option value="Anniversary">
                Anniversary
              </option>

            </select>


            {/* PACKAGE TYPE */}

            <select
              value={packageFilter}
              onChange={(e) => {

                setPackageFilter(
                  e.target.value
                );

                setCurrentPage(1);

              }}
            >

              <option value="All">
                All Package Types
              </option>

              <option value="Standard">
                Standard
              </option>

              <option value="Customized">
                Customized
              </option>

            </select>


            {/* STATUS */}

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
                All Status
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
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
                    Package
                  </th>

                  <th>
                    Category
                  </th>

                  <th>
                    Type
                  </th>

                  <th>
                    Price
                  </th>

                  <th>
                    Included
                  </th>

                  <th>
                    Bookings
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


                {currentPackages.length >
                0 ? (

                  currentPackages.map(
                    (pkg) => (

                      <tr
                        key={pkg.id}
                      >


                        {/* PACKAGE NAME */}

                        <td>

                          <div className="item-name">

                            <div className="item-icon">
                              {pkg.name.charAt(
                                0
                              )}
                            </div>

                            <strong>
                              {pkg.name}
                            </strong>

                          </div>

                        </td>


                        {/* CATEGORY */}

                        <td>

                          <span className="category-badge">
                            {pkg.category}
                          </span>

                        </td>


                        {/* TYPE */}

                        <td>

                          <span
                            className={`package-type-badge ${
                              pkg.type
                                .toLowerCase()
                            }`}
                          >
                            {pkg.type}
                          </span>

                        </td>


                        {/* PRICE */}

                        <td>

                          <strong className="package-price">
                            {formatPrice(
                              pkg.price
                            )}
                          </strong>

                        </td>


                        {/* SERVICES + ITEMS */}

                        <td>

                          <div className="package-included">

                            <span>
                              {pkg.services}
                              {" "}
                              Services
                            </span>

                            <span>
                              {pkg.items}
                              {" "}
                              Items
                            </span>

                          </div>

                        </td>


                        {/* BOOKINGS */}

                        <td>

                          <span className="count-badge">
                            {pkg.bookings}
                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <button
                            className={`status-badge ${
                              pkg.status.toLowerCase()
                            }`}
                            onClick={() =>
                              handleStatusChange(
                                pkg.id
                              )
                            }
                          >
                            {pkg.status}
                          </button>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="table-actions">


                            <button
                              className="edit-btn"
                              title="Edit Package"
                              onClick={() =>
                                alert(
                                  `Edit ${pkg.name}`
                                )
                              }
                            >
                              ✎
                            </button>


                            <button
                              className="view-btn"
                              title="View Package"
                              onClick={() =>
                                alert(
                                  `View ${pkg.name}`
                                )
                              }
                            >
                              👁
                            </button>


                            <button
                              className="delete-btn"
                              title="Delete Package"
                              onClick={() =>
                                handleDelete(
                                  pkg.id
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
                      colSpan="8"
                      className="empty-state"
                    >
                      No packages found.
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

              {filteredPackages.length ===
              0
                ? 0
                : startIndex + 1}

              -

              {Math.min(
                startIndex +
                  itemsPerPage,
                filteredPackages.length
              )}

              {" "}of{" "}

              {filteredPackages.length}

            </span>


            <div className="pagination-buttons">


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

export default Packages;

