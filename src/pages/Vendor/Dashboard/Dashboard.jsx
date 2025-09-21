import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";

import './Dashboard.css';

const VendorDashboard = () => {
  const [vendor, setVendor] = useState({
    name: 'CleanPro Services',
    email: 'cleanpro@example.com',
    phone: '+1 (555) 123-4567',
    avatar: null,
    joinedDate: '2024-03-15',
    rating: 4.8,
    totalReviews: 245,
    completedJobs: 320,
    activeJobs: 8,
    earnings: 18450,
    status: 'verified'
  });

  const [stats, setStats] = useState({
    todayEarnings: 425,
    weeklyEarnings: 1850,
    monthlyEarnings: 7200,
    pendingPayments: 950,
    totalCustomers: 156,
    repeatCustomers: 89,
    averageRating: 4.8,
    responseRate: 98
  });

  const [recentOrders, setRecentOrders] = useState([
    {
      id: 'SE001',
      service: 'House Deep Cleaning',
      customer: 'John Smith',
      date: '2025-09-20',
      time: '10:00 AM',
      status: 'upcoming',
      price: 120,
      address: '123 Main St, New York, NY',
      duration: '3 hours',
      specialInstructions: 'Please focus on kitchen and bathrooms'
    },
    {
      id: 'SE002',
      service: 'Office Cleaning',
      customer: 'Sarah Johnson',
      date: '2025-09-18',
      time: '6:00 PM',
      status: 'in-progress',
      price: 200,
      address: '456 Business Ave, Manhattan, NY',
      duration: '4 hours',
      specialInstructions: 'After business hours only'
    },
    {
      id: 'SE003',
      service: 'Apartment Cleaning',
      customer: 'Mike Davis',
      date: '2025-09-17',
      time: '2:00 PM',
      status: 'completed',
      price: 85,
      address: '789 Oak St, Brooklyn, NY',
      duration: '2 hours',
      rating: 5
    },
    {
      id: 'SE004',
      service: 'House Maintenance',
      customer: 'Lisa Brown',
      date: '2025-09-16',
      time: '9:00 AM',
      status: 'completed',
      price: 150,
      address: '321 Pine Ave, Queens, NY',
      duration: '3 hours',
      rating: 4
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'new_booking',
      message: 'New booking request from John Smith for tomorrow at 10:00 AM',
      time: '5 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'payment',
      message: 'Payment of $150 has been processed for order #SE003',
      time: '2 hours ago',
      read: false
    },
    {
      id: 3,
      type: 'review',
      message: 'Lisa Brown left a 5-star review for your service',
      time: '1 day ago',
      read: true
    },
    {
      id: 4,
      type: 'reminder',
      message: 'Reminder: Update your availability for next week',
      time: '2 days ago',
      read: true
    }
  ]);

  const [quickActions] = useState([
    { id: 1, title: 'Update Availability', icon: '📅', action: 'availability' },
    { id: 2, title: 'Manage Services', icon: '⚙️', action: 'services' },
    { id: 3, title: 'View Analytics', icon: '📊', action: 'analytics' },
    { id: 4, title: 'Customer Reviews', icon: '⭐', action: 'reviews' }
  ]);

  const [earningsData] = useState([
    { month: 'Mar', amount: 5200 },
    { month: 'Apr', amount: 6800 },
    { month: 'May', amount: 7500 },
    { month: 'Jun', amount: 8200 },
    { month: 'Jul', amount: 7800 },
    { month: 'Aug', amount: 9100 },
    { month: 'Sep', amount: 7200 }
  ]);

  const getStatusConfig = (status) => {
    const configs = {
      'upcoming': { class: 'status-upcoming', text: 'Upcoming', icon: '🕐' },
      'in-progress': { class: 'status-progress', text: 'In Progress', icon: '⚡' },
      'completed': { class: 'status-completed', text: 'Completed', icon: '✅' },
      'cancelled': { class: 'status-cancelled', text: 'Cancelled', icon: '❌' }
    };
    return configs[status] || configs['upcoming'];
  };

  const handleQuickAction = (action) => {
    console.log(`Action clicked: ${action}`);
    // Implement navigation or modal opening logic
  };

    const navigate = useNavigate();
      const handleServiceRequests = () => {
    navigate("/vserv");
  };
    const handleUpdateProfile = () => {
    navigate("/vprof");
  };

  const handleOrderAction = (action, order) => {
    switch (action) {
      case 'start':
        console.log('Start job:', order.id);
        // Update order status to in-progress
        break;
      case 'complete':
        console.log('Complete job:', order.id);
        // Update order status to completed
        break;
      case 'contact':
        console.log('Contact customer:', order.customer);
        // Open contact modal or navigation
        break;
      case 'directions':
        console.log('Get directions to:', order.address);
        // Open maps application
        break;
      default:
        break;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const renderStars = (rating) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map(star => (
          <span key={star} className={star <= rating ? 'star filled' : 'star'}>
            ⭐
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="vendor-dashboard-vend">
      {/* Header Section */}
      <div className="dashboard-header-vend">
        <div className="vendor-welcome">
          <div className="vendor-info">
            <div className="vendor-avatar">
              {vendor.avatar ? (
                <img src={vendor.avatar} alt={vendor.name} />
              ) : (
                <div className="avatar-placeholder">
                  {vendor.name.charAt(0)}
                </div>
              )}
              {vendor.status === 'verified' && (
                <div className="verified-badge">✓</div>
              )}
            </div>
            <div className="vendor-details">
              <h1>Welcome back, {vendor.name.split(' ')[0]}!</h1>
              <p>Ready to serve your customers today?</p>
              <div className="vendor-rating">
                {renderStars(Math.floor(vendor.rating))}
                <span className="rating-text">
                  {vendor.rating} ({vendor.totalReviews} reviews)
                </span>
              </div>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-primary" onClick={handleUpdateProfile}>
              Update Profile
            </button>
            <button className="btn-secondary" onClick={handleServiceRequests}>
              <span className="notification-icon">Service Requests</span>              
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-section-vend">
        <div className="stats-grid-vend">
          <div className="stat-card earnings">
            <div className="stat-header">
              <h3>Today's Earnings</h3>
              <span className="stat-icon">💰</span>
            </div>
            <div className="stat-value">{formatCurrency(stats.todayEarnings)}</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <h3>Active Jobs</h3>
              <span className="stat-icon">⚡</span>
            </div>
            <div className="stat-value">{vendor.activeJobs}</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <h3>Completed Jobs</h3>
              <span className="stat-icon">✅</span>
            </div>
            <div className="stat-value">{vendor.completedJobs}</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <h3>Average Rating</h3>
              <span className="stat-icon">⭐</span>
            </div>
            <div className="stat-value">{vendor.rating}</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Quick Actions */}
        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            {quickActions.map(action => (
              <div 
                key={action.id} 
                className="action-card"
                onClick={() => handleQuickAction(action.action)}
              >
                <div className="action-icon">{action.icon}</div>
                <h3>{action.title}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Orders</h2>
            <button className="view-all-btn">View All Orders</button>
          </div>
          <div className="orders-list">
            {recentOrders.map(order => {
              const statusConfig = getStatusConfig(order.status);
              return (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h3>{order.service}</h3>
                      <p className="customer-name">Customer: {order.customer}</p>
                      <p className="order-details">
                        📅 {order.date} at {order.time} • ⏱️ {order.duration}
                      </p>
                    </div>
                    <div className="order-status">
                      <span className={`status-badge ${statusConfig.class}`}>
                        <span className="status-icon">{statusConfig.icon}</span>
                        {statusConfig.text}
                      </span>
                      <div className="order-price">{formatCurrency(order.price)}</div>
                    </div>
                  </div>

                  <div className="order-details-section">
                    <div className="address">
                      <span className="label">📍 Location:</span>
                      <span className="value">{order.address}</span>
                    </div>
                    {order.specialInstructions && (
                      <div className="instructions">
                        <span className="label">📝 Instructions:</span>
                        <span className="value">{order.specialInstructions}</span>
                      </div>
                    )}
                    {order.rating && (
                      <div className="order-rating">
                        <span className="label">Customer Rating:</span>
                        {renderStars(order.rating)}
                      </div>
                    )}
                  </div>

                  <div className="order-actions">
                    {order.status === 'upcoming' && (
                      <>
                        <button 
                          className="btn-action primary"
                          onClick={() => handleOrderAction('start', order)}
                        >
                          Start Job
                        </button>
                        <button 
                          className="btn-action secondary"
                          onClick={() => handleOrderAction('contact', order)}
                        >
                          Contact Customer
                        </button>
                        <button 
                          className="btn-action secondary"
                          onClick={() => handleOrderAction('directions', order)}
                        >
                          Get Directions
                        </button>
                      </>
                    )}
                    
                    {order.status === 'in-progress' && (
                      <>
                        <button 
                          className="btn-action success"
                          onClick={() => handleOrderAction('complete', order)}
                        >
                          Mark Complete
                        </button>
                        <button 
                          className="btn-action secondary"
                          onClick={() => handleOrderAction('contact', order)}
                        >
                          Contact Customer
                        </button>
                      </>
                    )}
                    
                    {order.status === 'completed' && (
                      <div className="completed-info">
                        <span className="completed-text">Job completed successfully!</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Performance Overview */}
        <div className="dashboard-section">
          <h2>Performance Overview</h2>
          <div className="performance-grid">
            <div className="performance-card">
              <h4>Monthly Earnings Trend</h4>
              <div className="earnings-chart">
                <div className="chart-container">
                  {earningsData.map((item, index) => (
                    <div key={item.month} className="chart-bar">
                      <div 
                        className="bar" 
                        style={{ 
                          height: `${(item.amount / Math.max(...earningsData.map(d => d.amount))) * 100}%` 
                        }}
                      ></div>
                      <span className="bar-label">{item.month}</span>
                      <span className="bar-value">{formatCurrency(item.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="performance-metrics">
              <h4>Key Metrics</h4>
              <div className="metrics-list">
                <div className="metric-item">
                  <span className="metric-label">Response Rate</span>
                  <div className="metric-bar">
                    <div className="metric-fill" style={{ width: `${stats.responseRate}%` }}></div>
                  </div>
                  <span className="metric-value">{stats.responseRate}%</span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Customer Retention</span>
                  <div className="metric-bar">
                    <div className="metric-fill" style={{ width: `${(stats.repeatCustomers / stats.totalCustomers) * 100}%` }}></div>
                  </div>
                  <span className="metric-value">{Math.round((stats.repeatCustomers / stats.totalCustomers) * 100)}%</span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Job Completion Rate</span>
                  <div className="metric-bar">
                    <div className="metric-fill" style={{ width: '96%' }}></div>
                  </div>
                  <span className="metric-value">96%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Panel */}
        <div className="dashboard-section">
          <h2>Recent Notifications</h2>
          <div className="notifications-list">
            {notifications.slice(0, 4).map(notification => (
              <div 
                key={notification.id} 
                className={`notification-item ${notification.read ? 'read' : 'unread'}`}
              >
                <div className="notification-icon">
                  {notification.type === 'new_booking' && '📅'}
                  {notification.type === 'payment' && '💰'}
                  {notification.type === 'review' && '⭐'}
                  {notification.type === 'reminder' && '⏰'}
                </div>
                <div className="notification-content">
                  <p>{notification.message}</p>
                  <span className="notification-time">{notification.time}</span>
                </div>
                {!notification.read && <div className="unread-indicator"></div>}
              </div>
            ))}
          </div>
          <button className="view-all-notifications">View All Notifications</button>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
