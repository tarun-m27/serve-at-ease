import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { Link, useNavigate } from "react-router-dom";


const CustomerDashboard = () => {
      const navigate = useNavigate();

    const [user, setUser] = useState({
        name: 'Tarun',
        email: 'john.doe@example.com',
        avatar: null,
        memberSince: '2024-01-15',
        totalBookings: 24,
        completedServices: 20,
        activeBookings: 2,
    });

    const [recentBookings, setRecentBookings] = useState([
        {
            id: 1,
            service: 'Home Cleaning',
            vendor: 'CleanPro Services',
            date: '2025-09-20',
            time: '10:00 AM',
            status: 'upcoming',
            price: '$75',
            rating: null
        },
        {
            id: 2,
            service: 'Plumbing Repair',
            vendor: 'QuickFix Plumbers',
            date: '2025-09-15',
            time: '2:00 PM',
            status: 'completed',
            price: '$120',
            rating: 5
        },
        {
            id: 3,
            service: 'Garden Maintenance',
            vendor: 'GreenThumb Gardening',
            date: '2025-09-12',
            time: '9:00 AM',
            status: 'completed',
            price: '$90',
            rating: 4
        },
        {
            id: 4,
            service: 'AC Repair',
            vendor: 'CoolAir Technicians',
            date: '2025-09-18',
            time: '3:00 PM',
            status: 'in-progress',
            price: '$150',
            rating: null
        }
    ]);

    const [quickActions] = useState([
        { id: 1, title: 'Book New Service', icon: '📅', action: 'book' },
        { id: 2, title: 'Browse Vendors', icon: '👥', action: 'vendors' },
        { id: 3, title: 'My Favorites', icon: '❤️', action: 'favorites' },
        { id: 4, title: 'Help & Support', icon: '🎧', action: 'support' }
    ]);

    const [notifications] = useState([
        {
            id: 1,
            type: 'booking',
            message: 'Your home cleaning service is scheduled for tomorrow at 10:00 AM',
            time: '2 hours ago',
            read: false
        },
        {
            id: 2,
            type: 'rating',
            message: 'Please rate your recent plumbing service experience',
            time: '1 day ago',
            read: false
        },
        {
            id: 3,
            type: 'promotion',
            message: 'New vendor "EcoClean" is now available in your area',
            time: '2 days ago',
            read: true
        }
    ]);

    const handleQuickAction = (action) => {
        if (action === "book") {
            navigate("/cbrow");
        }
    };


    const getStatusBadge = (status) => {
        const statusConfig = {
            'upcoming': { class: 'status-upcoming', text: 'Upcoming' },
            'in-progress': { class: 'status-progress', text: 'In Progress' },
            'completed': { class: 'status-completed', text: 'Completed' },
            'cancelled': { class: 'status-cancelled', text: 'Cancelled' }
        };
        return statusConfig[status] || { class: 'status-default', text: status };
    };

    const renderStars = (rating) => {
        if (!rating) return <span className="no-rating">Not rated</span>;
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
        <div className="customer-dashboard">
            {/* Header Section */}
            <div className="dashboard-header-cust">
                <div className="welcome-section-cust">
                    <div className="user-info">
                        <div className="user-avatar">
                            {user.avatar ? (
                                <img src={user.avatar} alt={user.name} />
                            ) : (
                                <div className="avatar-placeholder">
                                    {user.name.charAt(0)}
                                </div>
                            )}
                        </div>
                        <div className="user-details">
                            <h1>Welcome back, {user.name.split(' ')[0]}!</h1>
                            <p>Ready to book your next service?</p>
                        </div>
                    </div>
                    <div className="header-actions">
                        <button
                            className="btn-primary"
                            onClick={() => navigate('/cbrow')}>
                            Book Service
                        </button>
                        <button
                            className="btn-secondary"
                            onClick={() => navigate("/corde")}
                        >
                            <span className="orders-icon">Orders</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                        <h3>{user.totalBookings}</h3>
                        <p>Total Bookings</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-info">
                        <h3>{user.completedServices}</h3>
                        <p>Completed Services</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">⏰</div>
                    <div className="stat-info">
                        <h3>{user.activeBookings}</h3>
                        <p>Active Bookings</p>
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

                {/* Recent Bookings */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>Recent Bookings</h2>
                        <button className="view-all-btn">View All</button>
                    </div>
                    <div className="bookings-list">
                        {recentBookings.slice(0, 4).map(booking => (
                            <div key={booking.id} className="booking-card">
                                <div className="booking-info">
                                    <div className="booking-header">
                                        <h3>{booking.service}</h3>
                                        <span className={`status-badge ${getStatusBadge(booking.status).class}`}>
                                            {getStatusBadge(booking.status).text}
                                        </span>
                                    </div>
                                    <p className="vendor-name">{booking.vendor}</p>
                                    <div className="booking-details">
                                        <span className="booking-date">
                                            📅 {new Date(booking.date).toLocaleDateString()} at {booking.time}
                                        </span>
                                        <span className="booking-price">{booking.price}</span>
                                    </div>
                                    {booking.rating && (
                                        <div className="booking-rating">
                                            {renderStars(booking.rating)}
                                        </div>
                                    )}
                                </div>
                                <div className="booking-actions">
                                    {booking.status === 'upcoming' && (
                                        <>
                                            <button className="btn-sm btn-outline">Reschedule</button>
                                            <button className="btn-sm btn-danger">Cancel</button>
                                        </>
                                    )}
                                    {booking.status === 'completed' && !booking.rating && (
                                        <button className="btn-sm btn-primary">Rate Service</button>
                                    )}
                                    {booking.status === 'in-progress' && (
                                        <button className="btn-sm btn-outline">Track Status</button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Notifications Panel */}
                <div className="dashboard-section">
                    <h2>Recent Notifications</h2>
                    <div className="notifications-list">
                        {notifications.slice(0, 3).map(notification => (
                            <div
                                key={notification.id}
                                className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                            >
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

export default CustomerDashboard;
