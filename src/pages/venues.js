
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function Venues() {

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);


  /* =========================
     VENUE DATA
  ========================= */

  const [venues, setVenues] = useState([
    {
      id: 1,
      name: "The Grand Palace",
      location: "Ahmedabad",
      type: "Banquet Hall",
      capacity: 500,
      price: 125000,
      bookings: 42,
      status: "Active",
    },
    {
      id: 2,
      name: "Royal Garden",
      location: "Vadodara",
      type: "Garden",
      capacity: 800,
      price: 95000,
      bookings: 35,
      status: "Active",
    },
    {
      id: 3,
      name: "Skyline Convention Center",
      location: "Ahmedabad",
      type: "Convention Center",
      capacity: 1200,
      price: 180000,
      bookings: 28,
      status: "Active",
    },
    {
      id: 4,
      name: "Celebration Banquet",
      location: "Anand",
      type: "Banquet Hall",
      capacity: 350,
      price: 75000,
      bookings: 31,
      status: "Active",
    },
    {
      id: 5,
      name: "Lakeside Resort",
      location: "Ahmedabad",
      type: "Resort",
      capacity: 600,
      price: 150000,
      bookings: 24,
      status: "Active",
    },
    {
      id: 6,
      name: "The Heritage Haveli",
      location: "Vadodara",
      type: "Heritage",
      capacity: 250,
      price: 110000,
      bookings: 18,
      status: "Inactive",
    },
    {
      id: 7,
      name: "Green Leaf Lawn",
      location: "Anand",
      type: "Garden",
      capacity: 700,
      price: 85000,
      bookings: 22,
      status: "Active",
    },
    {
      id: 8,
      name: "Elite Business Center",
      location: "Ahmedabad",
      type: "Convention Center",
      capacity: 450,
      price: 100000,
      bookings: 16,
      status: "Active",
    },
    {
      id: 9,
      name: "Sunset Resort",
      location: "Nadiad",
      type: "Resort",
      capacity: 550,
      price: 135000,
      bookings: 20,
      status: "Active",
    },
    {
      id: 10,
      name: "Royal Heritage Hall",
      location: "Vadodara",
      type: "Heritage",
      capacity: 300,
      price: 90000,
      bookings: 13,
      status: "Inactive",
    },
  ]);


  /* =========================
     PAGINATION
  ========================= */

  const itemsPerPage = 5;


  /* =========================
     SEARCH + FILTER
  ========================= */

  const filteredVenues = venues.filter(
    (venue) => {

      const searchValue =
        search.toLowerCase();


      const matchesSearch =
        venue.name
          .toLowerCase()
          .includes(searchValue) ||

        venue.location
          .toLowerCase()
          .includes(searchValue) ||

        venue.type
          .toLowerCase()
          .includes(searchValue);


      const matchesType =
        typeFilter === "All" ||
        venue.type === typeFilter;


      const matchesStatus =
        statusFilter === "All" ||
        venue.status === statusFilter;


      return (
        matchesSearch &&
        matchesType &&
        matchesStatus
      );
    }
  );


  /* =========================
     PAGINATION CALCULATION
  ========================= */

  const totalPages = Math.ceil(
    filteredVenues.length /
      itemsPerPage
  );


  const startIndex =
    (currentPage - 1) *
    itemsPerPage;


  const currentVenues =
    filteredVenues.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  /* =========================
     DELETE VENUE
  ========================= */

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this venue?"
      )
    ) {

      setVenues(
        venues.filter(
          (venue) =>
            venue.id !== id
        )
      );

    }
  };


  /* =========================
     STATUS CHANGE
  ========================= */

  const handleStatusChange = (id) => {

    setVenues(

      venues.map((venue) =>

        venue.id === id
          ? {
              ...venue,

              status:
                venue.status === "Active"
                  ? "Inactive"
                  : "Active",
            }

          : venue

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
              Venues
            </h1>

            <p>
              Manage event venues and their
              availability.
            </p>

          </div>


          <button
            className="primary-action-btn"
            onClick={() =>
              alert(
                "Open Create Venue form"
              )
            }
          >
            + Add Venue
          </button>

        </div>


        {/* =========================
            STAT CARDS
        ========================= */}

        <div className="content-stats">


          <div className="content-stat-card">

            <span>
              Total Venues
            </span>

            <strong>
              {venues.length}
            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Active Venues
            </span>

            <strong>

              {
                venues.filter(
                  (venue) =>
                    venue.status ===
                    "Active"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Total Capacity
            </span>

            <strong>

              {
                venues.reduce(
                  (total, venue) =>
                    total +
                    venue.capacity,
                  0
                )
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Total Bookings
            </span>

            <strong>

              {
                venues.reduce(
                  (total, venue) =>
                    total +
                    venue.bookings,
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
                placeholder="Search venues..."
                value={search}
                onChange={(e) => {

                  setSearch(
                    e.target.value
                  );

                  setCurrentPage(1);

                }}
              />

            </div>


            {/* VENUE TYPE FILTER */}

            <select
              value={typeFilter}
              onChange={(e) => {

                setTypeFilter(
                  e.target.value
                );

                setCurrentPage(1);

              }}
            >

              <option value="All">
                All Venue Types
              </option>

              <option value="Banquet Hall">
                Banquet Hall
              </option>

              <option value="Garden">
                Garden
              </option>

              <option value="Resort">
                Resort
              </option>

              <option value="Convention Center">
                Convention Center
              </option>

              <option value="Heritage">
                Heritage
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
                    Venue
                  </th>

                  <th>
                    Location
                  </th>

                  <th>
                    Type
                  </th>

                  <th>
                    Capacity
                  </th>

                  <th>
                    Starting Price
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


                {currentVenues.length > 0 ? (

                  currentVenues.map(
                    (venue) => (

                      <tr
                        key={venue.id}
                      >


                        {/* VENUE */}

                        <td>

                          <div className="item-name">

                            <div className="item-icon">
                              {venue.name.charAt(
                                0
                              )}
                            </div>

                            <strong>
                              {venue.name}
                            </strong>

                          </div>

                        </td>


                        {/* LOCATION */}

                        <td>

                          <div className="venue-location">

                            <span className="location-icon">
                              ⌖
                            </span>

                            <span>
                              {venue.location}
                            </span>

                          </div>

                        </td>


                        {/* TYPE */}

                        <td>

                          <span className="category-badge">
                            {venue.type}
                          </span>

                        </td>


                        {/* CAPACITY */}

                        <td>

                          <span className="capacity-value">
                            {venue.capacity}
                            {" "}
                            Guests
                          </span>

                        </td>


                        {/* PRICE */}

                        <td>

                          <strong className="venue-price">
                            {formatPrice(
                              venue.price
                            )}
                          </strong>

                        </td>


                        {/* BOOKINGS */}

                        <td>

                          <span className="count-badge">
                            {venue.bookings}
                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <button
                            className={`status-badge ${
                              venue.status.toLowerCase()
                            }`}
                            onClick={() =>
                              handleStatusChange(
                                venue.id
                              )
                            }
                          >
                            {venue.status}
                          </button>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="table-actions">


                            <button
                              className="view-btn"
                              title="View Venue"
                              onClick={() =>
                                alert(
                                  `View ${venue.name}`
                                )
                              }
                            >
                              👁
                            </button>


                            <button
                              className="edit-btn"
                              title="Edit Venue"
                              onClick={() =>
                                alert(
                                  `Edit ${venue.name}`
                                )
                              }
                            >
                              ✎
                            </button>


                            <button
                              className="delete-btn"
                              title="Delete Venue"
                              onClick={() =>
                                handleDelete(
                                  venue.id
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
                      No venues found.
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

              {filteredVenues.length === 0
                ? 0
                : startIndex + 1}

              -

              {Math.min(
                startIndex +
                  itemsPerPage,
                filteredVenues.length
              )}

              {" "}of{" "}

              {filteredVenues.length}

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


export default Venues;
