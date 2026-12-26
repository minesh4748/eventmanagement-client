import React, { useState } from "react";
import "../css/createevent.css";

function CreateEvent() {
  const [step, setStep] = useState(1);

  const [packageType, setPackageType] = useState("");

  const [eventDetails, setEventDetails] = useState({
    eventName: "",
    category: "",
    date: "",
    startTime: "",
    endTime: "",
    guests: "",
    description: "",
  });

  const [selectedVenue, setSelectedVenue] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState(null);

  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);

  // --------------------------------------------------
  // DATA
  // --------------------------------------------------

  const categories = [
    "Wedding",
    "Birthday",
    "Corporate",
    "Anniversary",
    "Engagement",
    "Other",
  ];

  const venues = [
    {
      id: 1,
      name: "Royal Palace",
      location: "Ahmedabad",
      capacity: 500,
      price: 25000,
    },
    {
      id: 2,
      name: "Grand Celebration Hall",
      location: "Vadodara",
      capacity: 300,
      price: 18000,
    },
    {
      id: 3,
      name: "Green Garden Resort",
      location: "Anand",
      capacity: 250,
      price: 15000,
    },
  ];

  const packages = [
    {
      id: 1,
      name: "Silver Package",
      price: 25000,
      description: "Basic event package",
      features: [
        "Venue setup",
        "Basic decoration",
        "Basic lighting",
      ],
    },
    {
      id: 2,
      name: "Gold Package",
      price: 45000,
      description: "Premium event package",
      features: [
        "Premium decoration",
        "Professional lighting",
        "Stage setup",
        "Sound system",
      ],
    },
    {
      id: 3,
      name: "Platinum Package",
      price: 75000,
      description: "Complete premium package",
      features: [
        "Luxury decoration",
        "Premium lighting",
        "Stage setup",
        "Sound system",
        "Event coordinator",
      ],
    },
  ];

  const themes = [
    {
      id: 1,
      name: "Royal",
      price: 10000,
    },
    {
      id: 2,
      name: "Elegant",
      price: 8000,
    },
    {
      id: 3,
      name: "Modern",
      price: 7000,
    },
    {
      id: 4,
      name: "Traditional",
      price: 6000,
    },
  ];

  const services = [
    {
      id: 1,
      name: "Photography",
      price: 12000,
    },
    {
      id: 2,
      name: "Videography",
      price: 15000,
    },
    {
      id: 3,
      name: "DJ & Music",
      price: 10000,
    },
    {
      id: 4,
      name: "Decoration",
      price: 18000,
    },
    {
      id: 5,
      name: "Event Coordinator",
      price: 8000,
    },
  ];

  const addons = [
    {
      id: 1,
      name: "Extra Chairs",
      price: 2000,
    },
    {
      id: 2,
      name: "Extra Tables",
      price: 3000,
    },
    {
      id: 3,
      name: "Extra Lighting",
      price: 5000,
    },
    {
      id: 4,
      name: "Flower Decoration",
      price: 7000,
    },
  ];

  const extraItems = [
    {
      id: 1,
      name: "Welcome Board",
      price: 1500,
    },
    {
      id: 2,
      name: "Photo Booth",
      price: 5000,
    },
    {
      id: 3,
      name: "LED Screen",
      price: 8000,
    },
    {
      id: 4,
      name: "Fog Machine",
      price: 3500,
    },
  ];

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------

  const formatPrice = (price) => {
    return `₹${price.toLocaleString("en-IN")}`;
  };

  const toggleItem = (
    item,
    selectedItems,
    setSelectedItems
  ) => {
    const exists = selectedItems.some(
      (selected) => selected.id === item.id
    );

    if (exists) {
      setSelectedItems(
        selectedItems.filter(
          (selected) => selected.id !== item.id
        )
      );
    } else {
      setSelectedItems([
        ...selectedItems,
        item,
      ]);
    }
  };

  // --------------------------------------------------
  // TOTAL
  // --------------------------------------------------

  const calculateTotal = () => {
    let total = 0;

    if (selectedVenue) {
      total += selectedVenue.price;
    }

    if (
      packageType === "standard" &&
      selectedPackage
    ) {
      total += selectedPackage.price;
    }

    if (
      packageType === "custom" &&
      selectedTheme
    ) {
      total += selectedTheme.price;
    }

    selectedServices.forEach(
      (service) => {
        total += service.price;
      }
    );

    selectedAddons.forEach(
      (addon) => {
        total += addon.price;
      }
    );

    selectedItems.forEach(
      (item) => {
        total += item.price;
      }
    );

    return total;
  };

  // --------------------------------------------------
  // NEXT
  // --------------------------------------------------

  const nextStep = () => {
    if (step < 6) {
      setStep(step + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // --------------------------------------------------
  // STEP 1
  // --------------------------------------------------

  const renderEventDetails = () => {
    return (
      <div className="create-section">

        <div className="section-title">
          <h2>Event Details</h2>
          <p>
            Tell us about the event you want to organize.
          </p>
        </div>

        <div className="form-grid">

          <div className="form-group full">
            <label>Event Name</label>

            <input
              type="text"
              placeholder="Enter event name"
              value={eventDetails.eventName}
              onChange={(e) =>
                setEventDetails({
                  ...eventDetails,
                  eventName: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group">
            <label>Event Category</label>

            <select
              value={eventDetails.category}
              onChange={(e) =>
                setEventDetails({
                  ...eventDetails,
                  category: e.target.value,
                })
              }
            >
              <option value="">
                Select category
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
          </div>

          <div className="form-group">
            <label>Number of Guests</label>

            <input
              type="number"
              placeholder="e.g. 150"
              value={eventDetails.guests}
              onChange={(e) =>
                setEventDetails({
                  ...eventDetails,
                  guests: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group">
            <label>Event Date</label>

            <input
              type="date"
              value={eventDetails.date}
              onChange={(e) =>
                setEventDetails({
                  ...eventDetails,
                  date: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group">
            <label>Start Time</label>

            <input
              type="time"
              value={eventDetails.startTime}
              onChange={(e) =>
                setEventDetails({
                  ...eventDetails,
                  startTime: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group">
            <label>End Time</label>

            <input
              type="time"
              value={eventDetails.endTime}
              onChange={(e) =>
                setEventDetails({
                  ...eventDetails,
                  endTime: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group full">
            <label>Additional Details</label>

            <textarea
              placeholder="Describe anything else about your event..."
              value={eventDetails.description}
              onChange={(e) =>
                setEventDetails({
                  ...eventDetails,
                  description: e.target.value,
                })
              }
            />
          </div>

        </div>

      </div>
    );
  };

  // --------------------------------------------------
  // STEP 2
  // --------------------------------------------------

  const renderPackageType = () => {
    return (
      <div className="create-section">

        <div className="section-title">
          <h2>Choose Your Package</h2>
          <p>
            Choose a standard package or customize your event.
          </p>
        </div>

        <div className="package-type-grid">

          <div
            className={`package-type-card ${
              packageType === "standard"
                ? "selected"
                : ""
            }`}
            onClick={() =>
              setPackageType("standard")
            }
          >
            <div className="package-icon">
              📦
            </div>

            <h3>Standard Package</h3>

            <p>
              Choose from our professionally designed
              packages.
            </p>

            <ul>
              <li>Pre-defined package</li>
              <li>Approved venue options</li>
              <li>Add-on services available</li>
            </ul>

            <button>
              {packageType === "standard"
                ? "Selected"
                : "Choose Standard"}
            </button>
          </div>


          <div
            className={`package-type-card ${
              packageType === "custom"
                ? "selected"
                : ""
            }`}
            onClick={() =>
              setPackageType("custom")
            }
          >
            <div className="package-icon">
              ✨
            </div>

            <h3>Customized Package</h3>

            <p>
              Build your event exactly the way you want.
            </p>

            <ul>
              <li>Select your own theme</li>
              <li>Select individual services</li>
              <li>Add extra items</li>
            </ul>

            <button>
              {packageType === "custom"
                ? "Selected"
                : "Customize Event"}
            </button>
          </div>

        </div>

      </div>
    );
  };

  // --------------------------------------------------
  // STEP 3
  // --------------------------------------------------

  const renderVenue = () => {
    return (
      <div className="create-section">

        <div className="section-title">
          <h2>Select Venue</h2>

          <p>
            Select an approved venue for your event.
          </p>
        </div>

        <div className="venue-grid">

          {venues.map((venue) => (

            <div
              className={`venue-card ${
                selectedVenue?.id === venue.id
                  ? "selected"
                  : ""
              }`}
              key={venue.id}
              onClick={() =>
                setSelectedVenue(venue)
              }
            >

              <div className="venue-image">
                🏛️
              </div>

              <div className="venue-content">

                <div className="venue-header">

                  <h3>{venue.name}</h3>

                  {selectedVenue?.id ===
                    venue.id && (
                    <span className="check">
                      ✓
                    </span>
                  )}

                </div>

                <p>
                  📍 {venue.location}
                </p>

                <p>
                  👥 Up to {venue.capacity} guests
                </p>

                <strong>
                  {formatPrice(venue.price)}
                </strong>

              </div>

            </div>

          ))}

        </div>

      </div>
    );
  };

  // --------------------------------------------------
  // STEP 4
  // --------------------------------------------------

  const renderPackageSelection = () => {

    if (packageType === "standard") {

      return (
        <div className="create-section">

          <div className="section-title">
            <h2>Select Standard Package</h2>

            <p>
              Choose the package that best fits your event.
            </p>
          </div>

          <div className="standard-package-grid">

            {packages.map((pkg) => (

              <div
                className={`standard-package-card ${
                  selectedPackage?.id === pkg.id
                    ? "selected"
                    : ""
                }`}
                key={pkg.id}
                onClick={() =>
                  setSelectedPackage(pkg)
                }
              >

                <h3>{pkg.name}</h3>

                <p>
                  {pkg.description}
                </p>

                <div className="package-price">
                  {formatPrice(pkg.price)}
                </div>

                <ul>
                  {pkg.features.map(
                    (feature) => (
                      <li key={feature}>
                        ✓ {feature}
                      </li>
                    )
                  )}
                </ul>

                <button>
                  {selectedPackage?.id ===
                  pkg.id
                    ? "Selected"
                    : "Select Package"}
                </button>

              </div>

            ))}

          </div>

          <div className="info-box">
            <strong>Note:</strong> You can add additional
            services to the standard package in the next step.
          </div>

        </div>
      );
    }

    return (
      <div className="create-section">

        <div className="section-title">
          <h2>Customize Your Event</h2>

          <p>
            Select a theme, services and extra items.
          </p>
        </div>


        {/* THEME */}

        <h3 className="sub-heading">
          Select Theme
        </h3>

        <div className="small-card-grid">

          {themes.map((theme) => (

            <div
              className={`small-card ${
                selectedTheme?.id === theme.id
                  ? "selected"
                  : ""
              }`}
              key={theme.id}
              onClick={() =>
                setSelectedTheme(theme)
              }
            >

              <div className="small-card-icon">
                🎨
              </div>

              <div>
                <h4>{theme.name}</h4>

                <span>
                  {formatPrice(theme.price)}
                </span>
              </div>

              {selectedTheme?.id ===
                theme.id && (
                <span className="check">
                  ✓
                </span>
              )}

            </div>

          ))}

        </div>


        {/* SERVICES */}

        <h3 className="sub-heading">
          Select Services
        </h3>

        <div className="small-card-grid">

          {services.map((service) => {

            const selected =
              selectedServices.some(
                (item) =>
                  item.id === service.id
              );

            return (
              <div
                className={`small-card ${
                  selected ? "selected" : ""
                }`}
                key={service.id}
                onClick={() =>
                  toggleItem(
                    service,
                    selectedServices,
                    setSelectedServices
                  )
                }
              >

                <div className="small-card-icon">
                  🛠️
                </div>

                <div>
                  <h4>{service.name}</h4>

                  <span>
                    {formatPrice(service.price)}
                  </span>
                </div>

                <input
                  type="checkbox"
                  checked={selected}
                  readOnly
                />

              </div>
            );
          })}

        </div>


        {/* EXTRA ITEMS */}

        <h3 className="sub-heading">
          Add Extra Items
        </h3>

        <div className="small-card-grid">

          {extraItems.map((item) => {

            const selected =
              selectedItems.some(
                (selectedItem) =>
                  selectedItem.id === item.id
              );

            return (
              <div
                className={`small-card ${
                  selected ? "selected" : ""
                }`}
                key={item.id}
                onClick={() =>
                  toggleItem(
                    item,
                    selectedItems,
                    setSelectedItems
                  )
                }
              >

                <div className="small-card-icon">
                  ➕
                </div>

                <div>
                  <h4>{item.name}</h4>

                  <span>
                    {formatPrice(item.price)}
                  </span>
                </div>

                <input
                  type="checkbox"
                  checked={selected}
                  readOnly
                />

              </div>
            );
          })}

        </div>

      </div>
    );
  };

  // --------------------------------------------------
  // STEP 5
  // --------------------------------------------------

  const renderAddons = () => {

    return (
      <div className="create-section">

        <div className="section-title">

          <h2>Add-on Services</h2>

          <p>
            Add optional services to your package.
          </p>

        </div>

        <div className="addon-grid">

          {addons.map((addon) => {

            const selected =
              selectedAddons.some(
                (item) =>
                  item.id === addon.id
              );

            return (
              <div
                className={`addon-card ${
                  selected ? "selected" : ""
                }`}
                key={addon.id}
                onClick={() =>
                  toggleItem(
                    addon,
                    selectedAddons,
                    setSelectedAddons
                  )
                }
              >

                <div className="addon-icon">
                  +
                </div>

                <div className="addon-content">

                  <h3>
                    {addon.name}
                  </h3>

                  <p>
                    Additional service
                  </p>

                  <strong>
                    {formatPrice(addon.price)}
                  </strong>

                </div>

                <div
                  className={`addon-checkbox ${
                    selected ? "checked" : ""
                  }`}
                >
                  {selected ? "✓" : ""}
                </div>

              </div>
            );
          })}

        </div>

        <div className="optional-note">
          Add-ons are optional. You can continue without
          selecting any add-ons.
        </div>

      </div>
    );
  };

  // --------------------------------------------------
  // STEP 6
  // --------------------------------------------------

  const renderCart = () => {

    return (
      <div className="create-section">

        <div className="section-title">

          <h2>Review Your Event</h2>

          <p>
            Review your selections before proceeding to payment.
          </p>

        </div>


        <div className="review-layout">

          <div className="review-card">

            <h3>Event Details</h3>

            <div className="review-row">
              <span>Event</span>
              <strong>
                {eventDetails.eventName ||
                  "Not specified"}
              </strong>
            </div>

            <div className="review-row">
              <span>Category</span>
              <strong>
                {eventDetails.category ||
                  "Not specified"}
              </strong>
            </div>

            <div className="review-row">
              <span>Date</span>
              <strong>
                {eventDetails.date ||
                  "Not specified"}
              </strong>
            </div>

            <div className="review-row">
              <span>Guests</span>
              <strong>
                {eventDetails.guests ||
                  "Not specified"}
              </strong>
            </div>

          </div>


          <div className="review-card">

            <h3>Venue & Package</h3>

            {selectedVenue && (
              <div className="review-row">
                <span>Venue</span>
                <strong>
                  {selectedVenue.name}
                </strong>
              </div>
            )}

            {selectedPackage && (
              <div className="review-row">
                <span>Package</span>
                <strong>
                  {selectedPackage.name}
                </strong>
              </div>
            )}

            {selectedTheme && (
              <div className="review-row">
                <span>Theme</span>
                <strong>
                  {selectedTheme.name}
                </strong>
              </div>
            )}

          </div>


          <div className="review-card">

            <h3>Additional Services</h3>

            {selectedServices.length === 0 &&
            selectedAddons.length === 0 &&
            selectedItems.length === 0 ? (
              <p className="empty-text">
                No additional services selected.
              </p>
            ) : (
              <>

                {selectedServices.map(
                  (service) => (
                    <div
                      className="review-row"
                      key={`service-${service.id}`}
                    >
                      <span>
                        {service.name}
                      </span>

                      <strong>
                        {formatPrice(
                          service.price
                        )}
                      </strong>
                    </div>
                  )
                )}

                {selectedAddons.map(
                  (addon) => (
                    <div
                      className="review-row"
                      key={`addon-${addon.id}`}
                    >
                      <span>
                        {addon.name}
                      </span>

                      <strong>
                        {formatPrice(
                          addon.price
                        )}
                      </strong>
                    </div>
                  )
                )}

                {selectedItems.map(
                  (item) => (
                    <div
                      className="review-row"
                      key={`item-${item.id}`}
                    >
                      <span>
                        {item.name}
                      </span>

                      <strong>
                        {formatPrice(
                          item.price
                        )}
                      </strong>
                    </div>
                  )
                )}

              </>
            )}

          </div>

        </div>


        {/* TOTAL */}

        <div className="total-card">

          <span>
            Estimated Total
          </span>

          <strong>
            {formatPrice(calculateTotal())}
          </strong>

        </div>

      </div>
    );
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="create-event-page">

      {/* HEADER */}

      <header className="create-header">

        <div>
          <h1>Create Event</h1>

          <p>
            Plan your perfect event in a few simple steps.
          </p>
        </div>

        <button
          className="back-dashboard"
          onClick={() =>
            window.history.back()
          }
        >
          ← Dashboard
        </button>

      </header>


      {/* PROGRESS */}

      <div className="progress-container">

        <div className="progress-line">
          <div
            className="progress-filled"
            style={{
              width: `${((step - 1) / 5) * 100}%`,
            }}
          />
        </div>

        {[
          "Event Details",
          "Package",
          "Venue",
          "Customize",
          "Add-ons",
          "Review",
        ].map((label, index) => {

          const number = index + 1;

          return (
            <div
              className={`progress-step ${
                step >= number
                  ? "active"
                  : ""
              }`}
              key={label}
            >

              <div className="step-number">
                {step > number
                  ? "✓"
                  : number}
              </div>

              <span>
                {label}
              </span>

            </div>
          );
        })}

      </div>


      {/* CONTENT */}

      <main className="create-container">

        {step === 1 &&
          renderEventDetails()}

        {step === 2 &&
          renderPackageType()}

        {step === 3 &&
          renderVenue()}

        {step === 4 &&
          renderPackageSelection()}

        {step === 5 &&
          renderAddons()}

        {step === 6 &&
          renderCart()}


        {/* FOOTER */}

        <div className="create-footer">

          <button
            className="previous-button"
            disabled={step === 1}
            onClick={previousStep}
          >
            ← Previous
          </button>


          <span>
            Step {step} of 6
          </span>


          {step < 6 ? (

            <button
              className="next-button"
              onClick={nextStep}
            >
              Continue →
            </button>

          ) : (

            <button
              className="next-button"
              onClick={() =>
                alert(
                  "Proceeding to payment..."
                )
              }
            >
              Proceed to Payment →
            </button>

          )}

        </div>

      </main>

    </div>
  );
}

export default CreateEvent;