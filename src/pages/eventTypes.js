
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function EventTypes() {

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [eventTypes, setEventTypes] = useState([
    {
      id: 1,
      name: "Engagement Ceremony",
      category: "Wedding",
      description: "Traditional engagement ceremony",
      status: "Active",
    },
    {
      id: 2,
      name: "Wedding Reception",
      category: "Wedding",
      description: "Wedding reception celebration",
      status: "Active",
    },
    {
      id: 3,
      name: "Kids Birthday",
      category: "Birthday",
      description: "Birthday party for children",
      status: "Active",
    },
    {
      id: 4,
      name: "Adult Birthday",
      category: "Birthday",
      description: "Birthday celebration for adults",
      status: "Active",
    },
    {
      id: 5,
      name: "Business Conference",
      category: "Corporate",
      description: "Corporate business conference",
      status: "Active",
    },
    {
      id: 6,
      name: "Product Launch",
      category: "Corporate",
      description: "New product launch event",
      status: "Inactive",
    },
    {
      id: 7,
      name: "Wedding Anniversary",
      category: "Anniversary",
      description: "Wedding anniversary celebration",
      status: "Active",
    },
  ]);

  const categories = [
    "Wedding",
    "Birthday",
    "Corporate",
    "Engagement",
    "Anniversary",
    "Social",
  ];

  const itemsPerPage = 5;

  const filteredTypes = eventTypes.filter((event) => {

    const matchesSearch =
      event.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      event.description
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      event.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" ||
      event.status === statusFilter;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus
    );
  });

  const totalPages = Math.ceil(
    filteredTypes.length / itemsPerPage
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const currentTypes = filteredTypes.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this event type?"
      )
    ) {
      setEventTypes(
        eventTypes.filter(
          (event) => event.id !== id
        )
      );
    }
  };

  const handleStatusChange = (id) => {

    setEventTypes(
      eventTypes.map((event) =>
        event.id === id
          ? {
              ...event,
              status:
                event.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : event
      )
    );
  };

  return (
    <AdminLayout>
    <section className="content-page">

      {/* HEADER */}
      <div className="content-page-header">

        <div>
          <h1>Event Types</h1>

          <p>
            Manage event types and their categories.
          </p>
        </div>

        <button
          className="primary-action-btn"
          onClick={() =>
            alert("Open Add Event Type form")
          }
        >
          + Add Event Type
        </button>

      </div>

      {/* STATS */}
      <div className="content-stats">

        <div className="content-stat-card">
          <span>Total Event Types</span>
          <strong>{eventTypes.length}</strong>
        </div>

        <div className="content-stat-card">
          <span>Active</span>
          <strong>
            {
              eventTypes.filter(
                (item) => item.status === "Active"
              ).length
            }
          </strong>
        </div>

        <div className="content-stat-card">
          <span>Inactive</span>
          <strong>
            {
              eventTypes.filter(
                (item) => item.status === "Inactive"
              ).length
            }
          </strong>
        </div>

        <div className="content-stat-card">
          <span>Categories Used</span>
          <strong>
            {
              new Set(
                eventTypes.map(
                  (item) => item.category
                )
              ).size
            }
          </strong>
        </div>

      </div>

      {/* CONTENT CARD */}
      <div className="content-card">

        {/* FILTERS */}
        <div className="content-toolbar">

          <div className="search-box">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search event types..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />

          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">
              All Categories
            </option>

            {categories.map((category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            ))}

          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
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

        {/* TABLE */}
        <div className="table-container">

          <table className="content-table">

            <thead>

              <tr>
                <th>Event Type</th>
                <th>Category</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {currentTypes.length > 0 ? (

                currentTypes.map((event) => (

                  <tr key={event.id}>

                    <td>

                      <div className="item-name">

                        <div className="item-icon">
                          {event.name.charAt(0)}
                        </div>

                        <strong>
                          {event.name}
                        </strong>

                      </div>

                    </td>

                    <td>

                      <span className="category-badge">
                        {event.category}
                      </span>

                    </td>

                    <td>
                      {event.description}
                    </td>

                    <td>

                      <button
                        className={`status-badge ${
                          event.status.toLowerCase()
                        }`}
                        onClick={() =>
                          handleStatusChange(
                            event.id
                          )
                        }
                      >
                        {event.status}
                      </button>

                    </td>

                    <td>

                      <div className="table-actions">

                        <button
                          className="edit-btn"
                          onClick={() =>
                            alert(
                              `Edit ${event.name}`
                            )
                          }
                        >
                          ✎
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(event.id)
                          }
                        >
                          🗑
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="empty-state"
                  >
                    No event types found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="pagination">

          <span>
            Showing{" "}
            {filteredTypes.length === 0
              ? 0
              : startIndex + 1}
            -
            {Math.min(
              startIndex + itemsPerPage,
              filteredTypes.length
            )}{" "}
            of {filteredTypes.length}
          </span>

          <div className="pagination-buttons">

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(
                  currentPage - 1
                )
              }
            >
              ←
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                className={
                  currentPage === page
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setCurrentPage(page)
                }
              >
                {page}
              </button>

            ))}

            <button
              disabled={
                currentPage === totalPages ||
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

export default EventTypes;
