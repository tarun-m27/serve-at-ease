import React, { useState, useEffect } from 'react';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);

  // Mock orders data - Replace with API call
  const mockOrders = [
    {
      id: 'SE001',
      bookingId: 'BK1694828400123',
      service: 'Professional House Cleaning',
      vendor: 'CleanPro Services',
      vendorId: 'vendor_001',
      date: '2025-09-20',
      time: '10:00 AM',
      status: 'upcoming',
      price: 75.00,
      address: '123 Main St, New York, NY 10001',
      duration: '2-3 hours',
      serviceType: 'Standard Cleaning',
      paymentMethod: 'Credit Card',
      rating: null,
      createdAt: '2025-09-15T14:30:00Z',
      estimatedCompletion: '2025-09-20T13:00:00Z'
    },
    {
      id: 'SE002',
      bookingId: 'BK1694742000456',
      service: 'Plumbing Repair',
      vendor: 'QuickFix Plumbers',
      vendorId: 'vendor_002',
      date: '2025-09-18',
      time: '2:00 PM',
      status: 'in-progress',
      price: 120.00,
      address: '456 Oak Ave, Brooklyn, NY 11201',
      duration: '1-2 hours',
      serviceType: 'Emergency Repair',
      paymentMethod: 'Cash',
      rating: null,
      createdAt: '2025-09-16T09:15:00Z',
      estimatedCompletion: '2025-09-18T16:00:00Z'
    },
    {
      id: 'SE003',
      bookingId: 'BK1694655600789',
      service: 'Garden Maintenance',
      vendor: 'GreenThumb Gardening',
      vendorId: 'vendor_003',
      date: '2025-09-15',
      time: '9:00 AM',
      status: 'completed',
      price: 90.00,
      address: '789 Pine St, Queens, NY 11375',
      duration: '3-4 hours',
      serviceType: 'Regular Maintenance',
      paymentMethod: 'Credit Card',
      rating: 4,
      createdAt: '2025-09-12T16:45:00Z',
      completedAt: '2025-09-15T13:30:00Z'
    },
    {
      id: 'SE004',
      bookingId: 'BK1694569200012',
      service: 'AC Installation & Repair',
      vendor: 'CoolAir Technicians',
      vendorId: 'vendor_004',
      date: '2025-09-12',
      time: '11:00 AM',
      status: 'completed',
      price: 150.00,
      address: '321 Elm Dr, Manhattan, NY 10025',
      duration: '2-5 hours',
      serviceType: 'Installation',
      paymentMethod: 'Credit Card',
      rating: 5,
      createdAt: '2025-09-08T11:20:00Z',
      completedAt: '2025-09-12T16:45:00Z'
    },
    {
      id: 'SE005',
      bookingId: 'BK1694482800345',
      service: 'Carpet Deep Cleaning',
      vendor: 'FreshCarpet Cleaners',
      vendorId: 'vendor_005',
      date: '2025-09-10',
      time: '3:00 PM',
      status: 'cancelled',
      price: 95.00,
      address: '654 Maple Ln, Staten Island, NY 10314',
      duration: '2-3 hours',
      serviceType: 'Deep Cleaning',
      paymentMethod: 'Credit Card',
      rating: null,
      createdAt: '2025-09-07T13:10:00Z',
      cancelledAt: '2025-09-09T10:30:00Z'
    }
  ];

  // Load orders data
  useEffect(() => {
    const loadOrders = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setOrders(mockOrders);
      setFilteredOrders(mockOrders);
      setIsLoading(false);
    };
    loadOrders();
  }, []);

  // Filter orders based on status and search
  useEffect(() => {
    let filtered = orders;

    // Filter by status
    if (activeFilter !== 'all') {
      filtered = filtered.filter(order => order.status === activeFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.bookingId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredOrders(filtered);
  }, [orders, activeFilter, searchTerm]);

  const getStatusConfig = (status) => {
    const configs = {
      'upcoming': { 
        class: 'status-upcoming', 
        text: 'Upcoming', 
        icon: '🕐',
        color: '#2196f3'
      },
      'in-progress': { 
        class: 'status-progress', 
        text: 'In Progress', 
        icon: '⚡',
        color: '#ff9800'
      },
      'completed': { 
        class: 'status-completed', 
        text: 'Completed', 
        icon: '✅',
        color: '#4caf50'
      },
      'cancelled': { 
        class: 'status-cancelled', 
        text: 'Cancelled', 
        icon: '❌',
        color: '#f44336'
      }
    };
    return configs[status] || configs['upcoming'];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleActionClick = (action, order) => {
    switch (action) {
      case 'track':
        console.log('Track order:', order.id);
        // Implement order tracking
        break;
      case 'cancel':
        console.log('Cancel order:', order.id);
        // Implement order cancellation
        break;
      case 'reschedule':
        console.log('Reschedule order:', order.id);
        // Implement order rescheduling
        break;
      case 'rate':
        console.log('Rate order:', order.id);
        // Implement rating system
        break;
      case 'reorder':
        console.log('Reorder service:', order.id);
        // Implement reordering
        break;
      case 'receipt':
        console.log('Download receipt:', order.id);
        // Implement receipt download
        break;
      default:
        break;
    }
  };

  const renderStars = (rating) => {
    if (!rating) return null;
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

  const getOrderCounts = () => {
    return {
      all: orders.length,
      upcoming: orders.filter(o => o.status === 'upcoming').length,
      'in-progress': orders.filter(o => o.status === 'in-progress').length,
      completed: orders.filter(o => o.status === 'completed').length,
      cancelled: orders.filter(o => o.status === 'cancelled').length
    };
  };

  if (isLoading) {
    return (
      <div className="orders-container loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      {/* Header */}
      <div className="orders-header">
        <h1>My Orders</h1>
        <p>Track and manage your service bookings</p>
      </div>

      {/* Search and Filters */}
      <div className="orders-controls">
        <div className="search-section">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search orders by service, vendor, or order ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        <div className="filter-tabs">
          {Object.entries(getOrderCounts()).map(([status, count]) => (
            <button
              key={status}
              className={`filter-tab ${activeFilter === status ? 'active' : ''}`}
              onClick={() => setActiveFilter(status)}
            >
              {status === 'all' ? 'All Orders' : 
               status === 'in-progress' ? 'In Progress' :
               status.charAt(0).toUpperCase() + status.slice(1)}
              <span className="count">({count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="orders-content">
        {filteredOrders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">📋</div>
            <h3>No orders found</h3>
            <p>
              {searchTerm || activeFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'You haven\'t made any bookings yet'}
            </p>
            {!searchTerm && activeFilter === 'all' && (
              <button className="browse-services-btn">
                Browse Services
              </button>
            )}
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map(order => {
              const statusConfig = getStatusConfig(order.status);
              return (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h3 className="service-name">{order.service}</h3>
                      <p className="vendor-name">by {order.vendor}</p>
                      <p className="order-id">Order #{order.id}</p>
                    </div>
                    <div className="order-status">
                      <span className={`status-badge ${statusConfig.class}`}>
                        <span className="status-icon">{statusConfig.icon}</span>
                        {statusConfig.text}
                      </span>
                    </div>
                  </div>

                  <div className="order-details">
                    <div className="detail-item">
                      <span className="label">📅 Date & Time:</span>
                      <span className="value">
                        {formatDate(order.date)} at {formatTime(order.time)}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="label">📍 Location:</span>
                      <span className="value">{order.address}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">⏱️ Duration:</span>
                      <span className="value">{order.duration}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">💰 Total:</span>
                      <span className="value price">${order.price.toFixed(2)}</span>
                    </div>
                  </div>

                  {order.rating && (
                    <div className="order-rating">
                      <span className="rating-label">Your Rating:</span>
                      {renderStars(order.rating)}
                    </div>
                  )}

                  <div className="order-actions">
                    <button 
                      className="btn-details"
                      onClick={() => handleOrderClick(order)}
                    >
                      View Details
                    </button>
                    
                    {order.status === 'upcoming' && (
                      <>
                        <button 
                          className="btn-action secondary"
                          onClick={() => handleActionClick('reschedule', order)}
                        >
                          Reschedule
                        </button>
                        <button 
                          className="btn-action danger"
                          onClick={() => handleActionClick('cancel', order)}
                        >
                          Cancel
                        </button>
                      </>
                    )}
                    
                    {order.status === 'in-progress' && (
                      <button 
                        className="btn-action primary"
                        onClick={() => handleActionClick('track', order)}
                      >
                        Track Status
                      </button>
                    )}
                    
                    {order.status === 'completed' && (
                      <>
                        {!order.rating && (
                          <button 
                            className="btn-action primary"
                            onClick={() => handleActionClick('rate', order)}
                          >
                            Rate Service
                          </button>
                        )}
                        <button 
                          className="btn-action secondary"
                          onClick={() => handleActionClick('reorder', order)}
                        >
                          Book Again
                        </button>
                        <button 
                          className="btn-action secondary"
                          onClick={() => handleActionClick('receipt', order)}
                        >
                          Receipt
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowOrderDetails(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order Details</h2>
              <button 
                className="modal-close"
                onClick={() => setShowOrderDetails(false)}
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <div className="order-summary">
                <h3>{selectedOrder.service}</h3>
                <p className="vendor">by {selectedOrder.vendor}</p>
                
                <div className="summary-grid">
                  <div className="summary-item">
                    <strong>Order ID:</strong>
                    <span>{selectedOrder.id}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Booking ID:</strong>
                    <span>{selectedOrder.bookingId}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Service Type:</strong>
                    <span>{selectedOrder.serviceType}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Date & Time:</strong>
                    <span>{formatDate(selectedOrder.date)} at {selectedOrder.time}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Duration:</strong>
                    <span>{selectedOrder.duration}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Address:</strong>
                    <span>{selectedOrder.address}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Payment Method:</strong>
                    <span>{selectedOrder.paymentMethod}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Total Amount:</strong>
                    <span className="price">${selectedOrder.price.toFixed(2)}</span>
                  </div>
                  <div className="summary-item">
                    <strong>Status:</strong>
                    <span className={`status-text ${getStatusConfig(selectedOrder.status).class}`}>
                      {getStatusConfig(selectedOrder.status).text}
                    </span>
                  </div>
                </div>

                {selectedOrder.rating && (
                  <div className="modal-rating">
                    <strong>Your Rating:</strong>
                    {renderStars(selectedOrder.rating)}
                  </div>
                )}
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                className="btn-secondary"
                onClick={() => setShowOrderDetails(false)}
              >
                Close
              </button>
              {selectedOrder.status === 'completed' && (
                <button 
                  className="btn-primary"
                  onClick={() => handleActionClick('reorder', selectedOrder)}
                >
                  Book Again
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
