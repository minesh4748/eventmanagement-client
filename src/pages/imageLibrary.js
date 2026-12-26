
import React, { useState } from "react";
import "../css/contentCatalog.css";
import AdminLayout from "../components/AdminLayout";

function ImageLibrary() {

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const [images, setImages] = useState([
    {
      id: 1,
      name: "Wedding Stage",
      category: "Wedding",
      type: "Reception",
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
      status: "Active",
    },
    {
      id: 2,
      name: "Wedding Couple",
      category: "Wedding",
      type: "Wedding",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552",
      status: "Active",
    },
    {
      id: 3,
      name: "Birthday Decoration",
      category: "Birthday",
      type: "Kids Birthday",
      url: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84",
      status: "Active",
    },
    {
      id: 4,
      name: "Birthday Party",
      category: "Birthday",
      type: "Adult Birthday",
      url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d",
      status: "Active",
    },
    {
      id: 5,
      name: "Corporate Conference",
      category: "Corporate",
      type: "Conference",
      url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
      status: "Active",
    },
    {
      id: 6,
      name: "Business Meeting",
      category: "Corporate",
      type: "Meeting",
      url: "https://images.unsplash.com/photo-1556761175-b413da4baf72",
      status: "Inactive",
    },
  ]);

  const filteredImages = images.filter((image) => {

    const matchesSearch =
      image.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      image.type
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      image.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id) => {

    if (
      window.confirm(
        "Are you sure you want to delete this image?"
      )
    ) {
      setImages(
        images.filter(
          (image) => image.id !== id
        )
      );
    }
  };

  const handleStatusChange = (id) => {

    setImages(
      images.map((image) =>
        image.id === id
          ? {
              ...image,
              status:
                image.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : image
      )
    );
  };

  return (

    <AdminLayout>
    <section className="content-page">

      {/* HEADER */}
      <div className="content-page-header">

        <div>
          <h1>Image Library</h1>

          <p>
            Manage images used across your event
            categories and event types.
          </p>
        </div>

        <button
          className="primary-action-btn"
          onClick={() =>
            alert("Open Upload Image form")
          }
        >
          + Upload Images
        </button>

      </div>

      {/* STATS */}
      <div className="content-stats">

        <div className="content-stat-card">
          <span>Total Images</span>
          <strong>{images.length}</strong>
        </div>

        <div className="content-stat-card">
          <span>Active Images</span>
          <strong>
            {
              images.filter(
                (item) =>
                  item.status === "Active"
              ).length
            }
          </strong>
        </div>

        <div className="content-stat-card">
          <span>Wedding Images</span>
          <strong>
            {
              images.filter(
                (item) =>
                  item.category === "Wedding"
              ).length
            }
          </strong>
        </div>

        <div className="content-stat-card">
          <span>Birthday Images</span>
          <strong>
            {
              images.filter(
                (item) =>
                  item.category === "Birthday"
              ).length
            }
          </strong>
        </div>

      </div>

      {/* IMAGE LIBRARY CARD */}
      <div className="content-card">

        {/* TOOLBAR */}
        <div className="content-toolbar">

          <div className="search-box">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search images..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value)
            }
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

        </div>

        {/* IMAGE GRID */}
        <div className="image-library-grid">

          {filteredImages.length > 0 ? (

            filteredImages.map((image) => (

              <div
                className="image-library-card"
                key={image.id}
              >

                {/* IMAGE */}
                <div className="library-image-wrapper">

                  <img
                    src={`${image.url}?auto=format&fit=crop&w=600&q=80`}
                    alt={image.name}
                  />

                  <div className="image-overlay">

                    <button
                      onClick={() =>
                        window.open(
                          image.url,
                          "_blank"
                        )
                      }
                    >
                      View
                    </button>

                  </div>

                </div>

                {/* DETAILS */}
                <div className="image-card-details">

                  <div className="image-card-title">

                    <div>
                      <strong>
                        {image.name}
                      </strong>

                      <span>
                        {image.type}
                      </span>
                    </div>

                    <button
                      className={`status-badge ${
                        image.status.toLowerCase()
                      }`}
                      onClick={() =>
                        handleStatusChange(
                          image.id
                        )
                      }
                    >
                      {image.status}
                    </button>

                  </div>

                  <div className="image-card-footer">

                    <span className="category-badge">
                      {image.category}
                    </span>

                    <div className="table-actions">

                      <button
                        className="edit-btn"
                        onClick={() =>
                          alert(
                            `Edit ${image.name}`
                          )
                        }
                      >
                        ✎
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(image.id)
                        }
                      >
                        🗑
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="image-empty-state">

              <div>
                🖼
              </div>

              <h3>
                No images found
              </h3>

              <p>
                Try changing your search or
                category filter.
              </p>

            </div>

          )}

        </div>

      </div>

    </section>
    </AdminLayout>
  );
}

export default ImageLibrary;
