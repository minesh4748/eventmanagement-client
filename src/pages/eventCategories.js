
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function EventCategories() {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Wedding",
      description: "Wedding and marriage related events",
      eventTypes: 8,
      status: "Active",
    },
    {
      id: 2,
      name: "Birthday",
      description: "Birthday celebration events",
      eventTypes: 5,
      status: "Active",
    },
    {
      id: 3,
      name: "Corporate",
      description: "Corporate and business events",
      eventTypes: 6,
      status: "Active",
    },
    {
      id: 4,
      name: "Engagement",
      description: "Engagement and ring ceremony events",
      eventTypes: 4,
      status: "Active",
    },
    {
      id: 5,
      name: "Anniversary",
      description: "Anniversary celebration events",
      eventTypes: 3,
      status: "Inactive",
    },
    {
      id: 6,
      name: "Social",
      description: "Social gatherings and celebrations",
      eventTypes: 4,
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

  const filteredCategories = categories.filter(
    (category) => {

      const matchesSearch =
        category.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        category.description
          .toLowerCase()
          .includes(search.toLowerCase());


      const matchesStatus =
        statusFilter === "All" ||
        category.status === statusFilter;


      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );


  /* =========================
     PAGINATION CALCULATION
  ========================= */

  const totalPages = Math.ceil(
    filteredCategories.length /
      itemsPerPage
  );


  const startIndex =
    (currentPage - 1) *
    itemsPerPage;


  const currentCategories =
    filteredCategories.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  /* =========================
     DELETE
  ========================= */

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this category?"
      )
    ) {

      setCategories(
        categories.filter(
          (category) =>
            category.id !== id
        )
      );

    }
  };


  /* =========================
     STATUS CHANGE
  ========================= */

  const handleStatusChange = (id) => {

    setCategories(

      categories.map(
        (category) =>

          category.id === id
            ? {
                ...category,

                status:
                  category.status ===
                  "Active"
                    ? "Inactive"
                    : "Active",
              }

            : category
      )

    );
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
              Event Categories
            </h1>

            <p>
              Manage categories used to
              organize your events.
            </p>

          </div>


          <button
            className="primary-action-btn"
            onClick={() =>
              alert(
                "Open Add Category form"
              )
            }
          >
            + Add Category
          </button>

        </div>


        {/* =========================
            STAT CARDS
        ========================= */}

        <div className="content-stats">


          <div className="content-stat-card">

            <span>
              Total Categories
            </span>

            <strong>
              {categories.length}
            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Active Categories
            </span>

            <strong>

              {
                categories.filter(
                  (item) =>
                    item.status ===
                    "Active"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Inactive Categories
            </span>

            <strong>

              {
                categories.filter(
                  (item) =>
                    item.status ===
                    "Inactive"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Total Event Types
            </span>

            <strong>

              {
                categories.reduce(
                  (total, item) =>
                    total +
                    item.eventTypes,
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


          {/* TOOLBAR */}

          <div className="content-toolbar">


            {/* SEARCH */}

            <div className="search-box">

              <span>
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search categories..."
                value={search}
                onChange={(e) => {

                  setSearch(
                    e.target.value
                  );

                  setCurrentPage(1);

                }}
              />

            </div>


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
                    Category
                  </th>

                  <th>
                    Description
                  </th>

                  <th>
                    Event Types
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


                {currentCategories.length >
                0 ? (

                  currentCategories.map(
                    (category) => (

                      <tr
                        key={category.id}
                      >


                        {/* CATEGORY */}

                        <td>

                          <div className="item-name">

                            <div className="item-icon">

                              {
                                category.name.charAt(
                                  0
                                )
                              }

                            </div>

                            <strong>
                              {category.name}
                            </strong>

                          </div>

                        </td>


                        {/* DESCRIPTION */}

                        <td>
                          {category.description}
                        </td>


                        {/* EVENT TYPES */}

                        <td>

                          <span className="count-badge">
                            {category.eventTypes}
                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <button
                            className={`status-badge ${
                              category.status.toLowerCase()
                            }`}
                            onClick={() =>
                              handleStatusChange(
                                category.id
                              )
                            }
                          >
                            {category.status}
                          </button>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="table-actions">


                            <button
                              className="edit-btn"
                              onClick={() =>
                                alert(
                                  `Edit ${category.name}`
                                )
                              }
                            >
                              ✎
                            </button>


                            <button
                              className="delete-btn"
                              onClick={() =>
                                handleDelete(
                                  category.id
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
                      colSpan="5"
                      className="empty-state"
                    >
                      No categories found.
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

              {filteredCategories.length ===
              0
                ? 0
                : startIndex + 1}

              -

              {Math.min(
                startIndex +
                  itemsPerPage,
                filteredCategories.length
              )}

              {" "}of{" "}

              {filteredCategories.length}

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


export default EventCategories;

