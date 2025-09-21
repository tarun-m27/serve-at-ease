import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Landing from './pages/Landing/LandingPage';
import CustomerDashboard from './pages/Customer/Dashboard/Dashboard'
import BrowseServices from './pages/Customer/BrowseServices/BrowseServices'
import Booking from './pages/Customer/Booking/Booking'
import Orders from './pages/Customer/Orders/Orders'
import Auth from './pages/Auth/Login'
import VendorDashboard from './pages/Vendor/Dashboard/Dashboard'
import VendorProfile from './pages/Vendor/Profile/Profile'
import ServiceRequests from './pages/Vendor/ServiceRequests/ServiceRequests'
import AdminDashboard from './pages/Admin/Dashboard/Dashboard'
import AdminUsers from './pages/Admin/Users/Users'
import FraudPanel from './pages/Admin/FraudPanel/FraudPanel'

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"    element={<Landing />} />
        <Route path="/login" element={<Auth />} />
        {/* <Route path="/nav" element={<Navbar />}   /> */}
        <Route path="/cdash" element={<CustomerDashboard />}   />
        <Route path="/cbrow" element={<BrowseServices />}   />
        <Route path="/cbook" element={<Booking />}   />
        <Route path="/corde" element={<Orders />}   />

        <Route path="/vdash" element={<VendorDashboard />}   />
        <Route path="/vprof" element={<VendorProfile />}   />
        <Route path="/vserv" element={<ServiceRequests />}   />

        <Route path="/adash" element={<AdminDashboard />}   />
        <Route path="/auser" element={<AdminUsers />}   />
        <Route path="/afrau" element={<FraudPanel />}   />

      </Routes>
    </BrowserRouter>
  );
}
