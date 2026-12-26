
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function Themes() {

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [currentPage, setCurrentPage] =
    useState(1);


  /* =========================
     THEME DATA
  ========================= */

  const [themes, setThemes] = useState([
    {
      id: 1,
      name: "Royal Elegance",
      category: "Wedding",
      description:
        "Elegant royal theme with luxurious decorations.",
      primaryColor: "#8B5E3C",
      accentColor: "#D4AF37",
      events: 42,
      status: "Active",
    },

    {
      id: 2,
      name: "Modern Minimal",
      category: "Wedding",
      description:
        "Clean and minimal design for modern weddings.",
      primaryColor: "#374151",
      accentColor: "#D1D5DB",
      events: 35,
      status: "Active",
    },

    {
      id: 3,
      name: "Floral Paradise",
      category: "Wedding",
      description:
        "Beautiful floral decoration inspired theme.",
      primaryColor: "#C2416C",
      accentColor: "#F9A8D4",
      events: 28,
      status: "Active",
    },

    {
      id: 4,
      name: "Kids Wonderland",
      category: "Birthday",
      description:
        "Colorful and playful theme for kids.",
      primaryColor: "#6366F1",
      accentColor: "#FBBF24",
      events: 51,
      status: "Active",
    },

    {
      id: 5,
      name: "Neon Party",
      category: "Birthday",
      description:
        "Energetic neon theme for modern parties.",
      primaryColor: "#7C3AED",
      accentColor: "#22D3EE",
      events: 24,
      status: "Active",
    },

    {
      id: 6,
      name: "Corporate Blue",
      category: "Corporate",
      description:
        "Professional corporate event theme.",
      primaryColor: "#1D4ED8",
      accentColor: "#60A5FA",
      events: 38,
      status: "Active",
    },

    {
      id: 7,
      name: "Business Classic",
      category: "Corporate",
      description:
        "Classic and professional business theme.",
      primaryColor: "#1F2937",
      accentColor: "#9CA3AF",
      events: 19,
      status: "Inactive",
    },

    {
      id: 8,
      name: "Romantic Evening",
      category: "Anniversary",
      description:
        "Warm and romantic theme for anniversaries.",
      primaryColor: "#9F1239",
      accentColor: "#FDA4AF",
      events: 17,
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

  const filteredThemes = themes.filter(
    (theme) => {

      const matchesSearch =
        theme.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        theme.category
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        theme.description
          .toLowerCase()
          .includes(search.toLowerCase());


      const matchesCategory =
        categoryFilter === "All" ||
        theme.category === categoryFilter;


      const matchesStatus =
        statusFilter === "All" ||
        theme.status === statusFilter;


      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    }
  );


  /* =========================
     PAGINATION CALCULATION
  ========================= */

  const totalPages = Math.ceil(
    filteredThemes.length /
      itemsPerPage
  );


  const startIndex =
    (currentPage - 1) *
    itemsPerPage;


  const currentThemes =
    filteredThemes.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  /* =========================
     DELETE THEME
  ========================= */

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this theme?"
      )
    ) {

      setThemes(
        themes.filter(
          (theme) => theme.id !== id
        )
      );

    }
  };


  /* =========================
     STATUS CHANGE
  ========================= */

  const handleStatusChange = (id) => {

    setThemes(

      themes.map((theme) =>

        theme.id === id
          ? {
              ...theme,

              status:
                theme.status === "Active"
                  ? "Inactive"
                  : "Active",
            }

          : theme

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
              Themes
            </h1>

            <p>
              Manage visual themes used for
              different types of events.
            </p>

          </div>


          <button
            className="primary-action-btn"
            onClick={() =>
              alert(
                "Open Create Theme form"
              )
            }
          >
            + Create Theme
          </button>

        </div>


        {/* =========================
            STAT CARDS
        ========================= */}

        <div className="content-stats">


          <div className="content-stat-card">

            <span>
              Total Themes
            </span>

            <strong>
              {themes.length}
            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Active Themes
            </span>

            <strong>

              {
                themes.filter(
                  (theme) =>
                    theme.status === "Active"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Inactive Themes
            </span>

            <strong>

              {
                themes.filter(
                  (theme) =>
                    theme.status === "Inactive"
                ).length
              }

            </strong>

          </div>


          <div className="content-stat-card">

            <span>
              Total Usage
            </span>

            <strong>

              {
                themes.reduce(
                  (total, theme) =>
                    total + theme.events,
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
                placeholder="Search themes..."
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

              <option value="Wedding">
                Wedding
              </option>

              <option value="Birthday">
                Birthday
              </option>

              <option value="Corporate">
                Corporate
              </option>

              <option value="Anniversary">
                Anniversary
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
                    Theme
                  </th>

                  <th>
                    Category
                  </th>

                  <th>
                    Description
                  </th>

                  <th>
                    Colors
                  </th>

                  <th>
                    Usage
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


                {currentThemes.length > 0 ? (

                  currentThemes.map(
                    (theme) => (

                      <tr
                        key={theme.id}
                      >


                        {/* THEME */}

                        <td>

                          <div className="item-name">

                            <div
                              className="theme-preview"
                              style={{
                                background: `linear-gradient(
                                  135deg,
                                  ${theme.primaryColor},
                                  ${theme.accentColor}
                                )`,
                              }}
                            />

                            <strong>
                              {theme.name}
                            </strong>

                          </div>

                        </td>


                        {/* CATEGORY */}

                        <td>

                          <span className="category-badge">
                            {theme.category}
                          </span>

                        </td>


                        {/* DESCRIPTION */}

                        <td>
                          {theme.description}
                        </td>


                        {/* COLORS */}

                        <td>

                          <div className="theme-colors">

                            <span
                              className="color-dot"
                              style={{
                                backgroundColor:
                                  theme.primaryColor,
                              }}
                              title={
                                theme.primaryColor
                              }
                            />

                            <span
                              className="color-dot"
                              style={{
                                backgroundColor:
                                  theme.accentColor,
                              }}
                              title={
                                theme.accentColor
                              }
                            />

                          </div>

                        </td>


                        {/* USAGE */}

                        <td>

                          <span className="count-badge">
                            {theme.events}
                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <button
                            className={`status-badge ${
                              theme.status.toLowerCase()
                            }`}
                            onClick={() =>
                              handleStatusChange(
                                theme.id
                              )
                            }
                          >
                            {theme.status}
                          </button>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="table-actions">


                            <button
                              className="view-btn"
                              title="Preview Theme"
                              onClick={() =>
                                alert(
                                  `Preview ${theme.name}`
                                )
                              }
                            >
                              👁
                            </button>


                            <button
                              className="edit-btn"
                              title="Edit Theme"
                              onClick={() =>
                                alert(
                                  `Edit ${theme.name}`
                                )
                              }
                            >
                              ✎
                            </button>


                            <button
                              className="delete-btn"
                              title="Delete Theme"
                              onClick={() =>
                                handleDelete(
                                  theme.id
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
                      colSpan="7"
                      className="empty-state"
                    >
                      No themes found.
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

              {filteredThemes.length === 0
                ? 0
                : startIndex + 1}

              -

              {Math.min(
                startIndex +
                  itemsPerPage,
                filteredThemes.length
              )}

              {" "}of{" "}

              {filteredThemes.length}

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


export default Themes;
