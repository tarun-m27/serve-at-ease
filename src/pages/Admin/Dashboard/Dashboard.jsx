import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { Link, useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  
  const [stats, setStats] = useState({
    totalUsers: 1250,
    totalVendors: 320,
    totalServices: 540,
    totalBookings: 1845,
    revenueToday: 1750,
    revenueThisMonth: 52300,
    activeSessions: 42,
  });

  const [recentUsers, setRecentUsers] = useState([]);
  const [recentVendors, setRecentVendors] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [systemAlerts, setSystemAlerts] = useState([]);

  // Simulate data fetch
  useEffect(() => {
    // Mock recent users
    setRecentUsers([
      { id: 1, name: 'john.doe@example.com', role: 'Customer', joined: '2025-09-18' },
      { id: 2, name: 'alice.smith@example.com', role: 'Vendor', joined: '2025-09-17' },
      { id: 3, name: 'michael.brown@example.com', role: 'Customer', joined: '2025-09-16' },
    ]);

    // Mock recent vendors
    setRecentVendors([
      { id: 1, name: 'CleanPro Services', verified: true, rating: 4.8, joined: '2023-05-10' },
      { id: 2, name: 'PlumbRight Solutions', verified: true, rating: 4.6, joined: '2022-11-22' },
    ]);

    // Mock recent bookings
    setRecentBookings([
      { id: 'BK1001', customer: 'Jane Doe', vendor: 'CleanPro Services', service: 'House Cleaning', date: '2025-09-20', status: 'completed' },
      { id: 'BK1002', customer: 'Mark Lee', vendor: 'PlumbRight Solutions', service: 'Emergency Plumbing', date: '2025-09-21', status: 'upcoming' },
      { id: 'BK1003', customer: 'Sophie Turner', vendor: 'CleanPro Services', service: 'Office Cleaning', date: '2025-09-19', status: 'cancelled' },
    ]);

    // Mock system alerts
    setSystemAlerts([
      { id: 1, type: 'warning', message: 'Vendor CleanPro Services has not updated availability since 30 days ago.' },
      { id: 2, type: 'info', message: 'New version of Serve at Ease platform will be deployed tomorrow.' },
      { id: 3, type: 'critical', message: 'System maintenance scheduled in 1 hour.' },
    ]);
  }, []);

  const renderStatusBadge = (status) => {
    const statuses = {
      completed: { class: 'status-completed', text: 'Completed' },
      upcoming: { class: 'status-upcoming', text: 'Upcoming' },
      cancelled: { class: 'status-cancelled', text: 'Cancelled' },
    };
    const s = statuses[status] || { class: 'status-unknown', text: status };
    return <span className={`status-badge ${s.class}`}>{s.text}</span>;
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div>

        <h1>Admin Dashboard</h1>
        <p>Overview of system performance and key metrics</p>
        </div>
        <div>
          <button className='btn-dash1' onClick={() => navigate('/auser')}>Users</button>
          <button className='btn-dash1' onClick={() => navigate('/afrau')}> Fraud Section</button>
        </div>

      </header>

      <section className="stats-grid">
        <div className="stats-grid-row">

          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-value">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Vendors</h3>
            <p className="stat-value">{stats.totalVendors}</p>
          </div>
          <div className="stat-card">
            <h3>Total Services</h3>
            <p className="stat-value">{stats.totalServices}</p>
          </div>

        </div>
        <br />
        <div className="stats-grid-row">
          <div className="stat-card">
            <h3>Total Bookings</h3>
            <p className="stat-value">{stats.totalBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Revenue Today</h3>
            <p className="stat-value">${stats.revenueToday.toLocaleString()}</p>
          </div>
          <div className="stat-card">
            <h3>Revenue This Month</h3>
            <p className="stat-value">${stats.revenueThisMonth.toLocaleString()}</p>
          </div>
        </div>

      </section>

      <section className="dashboard-section">
        <h2>Recent Users</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Date Joined</th>
            </tr>
          </thead>
          <tbody>
            {recentUsers.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.role}</td>
                <td>{user.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="dashboard-section">
        <h2>Recent Vendors</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Verified</th>
              <th>Rating</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {recentVendors.map(vendor => (
              <tr key={vendor.id}>
                <td>{vendor.name}</td>
                <td>{vendor.verified ? '✓' : '✗'}</td>
                <td>{vendor.rating.toFixed(1)}</td>
                <td>{vendor.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="dashboard-section">
        <h2>Recent Bookings</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Vendor</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentBookings.map(booking => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.customer}</td>
                <td>{booking.vendor}</td>
                <td>{booking.service}</td>
                <td>{booking.date}</td>
                <td>{renderStatusBadge(booking.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="dashboard-section alerts-section">
        <h2>System Alerts</h2>
        <ul className="alerts-list">
          {systemAlerts.map(alert => (
            <li key={alert.id} className={`alert alert-${alert.type}`}>
              {alert.message}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminDashboard;
