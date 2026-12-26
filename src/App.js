import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import UserDashBoard from "./pages/userdashboard";
import CreateEvent from "./pages/createEvent";
import AdminDashboard from "./pages/admindashboard";
import ServiceProviderDashboard from "./pages/serviceproviderdashboard";
import EventTypes from "./pages/eventTypes";
import EventCategories from "./pages/eventCategories";
import ImageLibrary from "./pages/imageLibrary";
import Packages from "./pages/packages";
import Themes from "./pages/themes";
import Services from "./pages/services";
import Venues from "./pages/venues";
import Bookings from "./pages/bookings";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/userdashboard" element={<UserDashBoard />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/providerdashboard" element={<ServiceProviderDashboard />} />
        <Route
  path="/admin/categories"
  element={<EventCategories />}
/>
<Route
  path="/admin/themes"
  element={<Themes />}
/>

<Route
  path="/admin/services"
  element={<Services />}
/>

<Route
  path="/admin/event-types"
  element={<EventTypes />}
/>

<Route
  path="/admin/packages"
  element={<Packages />}
/>

<Route
  path="/admin/image-library"
  element={<ImageLibrary />}
/>
<Route
  path="/admin/venues"
  element={<Venues />}
/>

<Route
  path="/admin/bookings"
  element={<Bookings />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;