
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function Services() {

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const [providerFilter, setProviderFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [currentPage, setCurrentPage] =
    useState(1);


  /* =========================
     SERVICE DATA
  ========================= */

  const [services, setServices] = useState([
    {
      id: 1,
      name: "Wedding Photography",
      category: "Photography",
      provider: "Rahul Photography",
      price: 25000,
      duration: "8 Hours",
      bookings: 42,
      status: "Active",
    },

    {
      id: 2,
      name: "Pre-Wedding Shoot",
      category: "Photography",
      provider: "Rahul Photography",
      price: 18000,
      duration: "5 Hours",
      bookings: 31,
      status: "Active",
    },

    {
      id: 3,
      name: "Catering Service",
      category: "Catering",
      provider: "Royal Caterers",
      price: 650,
      duration: "Per Plate",
      bookings: 56,
      status: "Active",
    },

    {
      id: 4,
      name: "DJ & Sound System",
      category: "Entertainment",
      provider: "DJ Beats",
      price: 15000,
      duration: "6 Hours",
      bookings: 38,
      status: "Active",
    },

    {
      id: 5,
      name: "Wedding Decoration",
      category: "Decoration",
      provider: "Decor World",
      price: 45000,
      duration: "1 Day",
      bookings: 29,
      status: "Active",
    },

    {
      id: 6,
      name: "Stage Decoration",
      category: "Decoration",
      provider: "Decor World",
      price: 22000,
      duration: "1 Day",
      bookings: 21,
      status: "Active",
    },

    {
      id: 7,
      name: "Event Makeup",
      category: "Beauty",
      provider: "Glow Studio",
      price: 8000,
      duration: "3 Hours",
      bookings: 18,
      status: "Inactive",
    },

    {
      id: 8,
      name: "Live Band",
      category: "Entertainment",
      provider: "The Rhythm Band",
      price: 35000,
      duration: "4 Hours",
      bookings: 14,
      status: "Active",
    },

    {
      id: 9,
      name: "Event Videography",
      category: "Photography",
      provider: "Vision Films",
      price: 30000,
      duration: "8 Hours",
      bookings: 25,
      status: "Active",
    },

    {
      id: 10,
      name: "Mehndi Artist",
      category: "Beauty",
      provider: "Mehndi Art Studio",
      price: 6000,
      duration: "4 Hours",
      bookings: 17,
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

  const filteredServices = services.filter(
    (service) => {

      const searchValue =
        search.toLowerCase();


      const matchesSearch =
        service.name
          .toLowerCase()
          .includes(searchValue) ||

        service.category
          .toLowerCase()
          .includes(searchValue) ||

        service.provider
          .toLowerCase()
          .includes(searchValue);


      const matchesCategory =
        categoryFilter === "All" ||
        service.category ===
          categoryFilter;


      const matchesProvider =
        providerFilter === "All" ||
        service.provider ===
          providerFilter;


      const matchesStatus =
        statusFilter === "All" ||
        service.status ===
          statusFilter;


      return (
        matchesSearch &&
        matchesCategory &&
        matchesProvider &&
        matchesStatus
      );
    }
  );


  /* =========================
     PAGINATION CALCULATION
  ========================= */

  const totalPages = Math.ceil(
    filteredServices.length /
      itemsPerPage
  );


  const startIndex =
    (currentPage - 1) *
    itemsPerPage;


  const currentServices =
    filteredServices.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  /* =========================
     DELETE SERVICE
  ========================= */

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this service?"
      )
    ) {

      setServices(
        services.filter(
          (service) =>
            service.id !== id
        )
      );

    }
  };


  /* =========================
     STATUS CHANGE
  ========================= */

  const handleStatusChange = (id) => {

    setServices(

      services.map((service) =>

        service.id === id
          ? {
              ...service,

              status:
                service.status ===
                "Active"
                  ? "Inactive"
                  : "Active",
            }

          : service

      )

    );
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
              Services
            </h1>

            <p>
              Manage event services and
              service providers.
            </p>

          </div>


          <button
            className="primary-action-btn"
            onClick={() =>
              alert(
                "Open Create Service form"
              )
            }
          >
            + Add Service
          </button>

        </div>


        {/* =========================
            STAT CARDS
        ========================= */}

        <div className="content-stats">


          <div className="content-stat-card">

            <span>
              Total Services
            </span>

            <strong>
              {services.length}
            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Active Services
            </span>

            <strong>

              {
                services.filter(
                  (service) =>
                    service.status ===
                    "Active"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Service Providers
            </span>

            <strong>

              {
                new Set(
                  services.map(
                    (service) =>
                      service.provider
                  )
                ).size
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Total Bookings
            </span>

            <strong>

              {
                services.reduce(
                  (total, service) =>
                    total +
                    service.bookings,
                  0
                )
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
                placeholder="Search services..."
                value={search}
                onChange={(e) => {

                  setSearch(
                    e.target.value
                  );

                  setCurrentPage(1);

                }}
              />

            </div>


            {/* CATEGORY FILTER */}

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

              <option value="Photography">
                Photography
              </option>

              <option value="Catering">
                Catering
              </option>

              <option value="Decoration">
                Decoration
              </option>

              <option value="Entertainment">
                Entertainment
              </option>

              <option value="Beauty">
                Beauty
              </option>

            </select>


            {/* PROVIDER FILTER */}

            <select
              value={providerFilter}
              onChange={(e) => {

                setProviderFilter(
                  e.target.value
                );

                setCurrentPage(1);

              }}
            >

              <option value="All">
                All Providers
              </option>

              <option value="Rahul Photography">
                Rahul Photography
              </option>

              <option value="Royal Caterers">
                Royal Caterers
              </option>

              <option value="DJ Beats">
                DJ Beats
              </option>

              <option value="Decor World">
                Decor World
              </option>

              <option value="Glow Studio">
                Glow Studio
              </option>

              <option value="The Rhythm Band">
                The Rhythm Band
              </option>

              <option value="Vision Films">
                Vision Films
              </option>

              <option value="Mehndi Art Studio">
                Mehndi Art Studio
              </option>

            </select>


            {/* STATUS FILTER */}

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
                    Service
                  </th>

                  <th>
                    Category
                  </th>

                  <th>
                    Provider
                  </th>

                  <th>
                    Price
                  </th>

                  <th>
                    Duration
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


                {currentServices.length >
                0 ? (

                  currentServices.map(
                    (service) => (

                      <tr
                        key={service.id}
                      >


                        {/* SERVICE */}

                        <td>

                          <div className="item-name">

                            <div className="item-icon">
                              {service.name.charAt(
                                0
                              )}
                            </div>

                            <strong>
                              {service.name}
                            </strong>

                          </div>

                        </td>


                        {/* CATEGORY */}

                        <td>

                          <span className="category-badge">
                            {service.category}
                          </span>

                        </td>


                        {/* PROVIDER */}

                        <td>

                          <div className="provider-name">

                            <div className="provider-avatar">
                              {service.provider.charAt(
                                0
                              )}
                            </div>

                            <span>
                              {service.provider}
                            </span>

                          </div>

                        </td>


                        {/* PRICE */}

                        <td>

                          <strong className="service-price">
                            {formatPrice(
                              service.price
                            )}
                          </strong>

                        </td>


                        {/* DURATION */}

                        <td>
                          {service.duration}
                        </td>


                        {/* BOOKINGS */}

                        <td>

                          <span className="count-badge">
                            {service.bookings}
                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <button
                            className={`status-badge ${
                              service.status.toLowerCase()
                            }`}
                            onClick={() =>
                              handleStatusChange(
                                service.id
                              )
                            }
                          >
                            {service.status}
                          </button>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="table-actions">


                            <button
                              className="view-btn"
                              title="View Service"
                              onClick={() =>
                                alert(
                                  `View ${service.name}`
                                )
                              }
                            >
                              👁
                            </button>


                            <button
                              className="edit-btn"
                              title="Edit Service"
                              onClick={() =>
                                alert(
                                  `Edit ${service.name}`
                                )
                              }
                            >
                              ✎
                            </button>


                            <button
                              className="delete-btn"
                              title="Delete Service"
                              onClick={() =>
                                handleDelete(
                                  service.id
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
                      No services found.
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

              {filteredServices.length ===
              0
                ? 0
                : startIndex + 1}

              -

              {Math.min(
                startIndex +
                  itemsPerPage,
                filteredServices.length
              )}

              {" "}of{" "}

              {filteredServices.length}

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


export default Services;

