import React, { useState, useEffect } from 'react';
import './ServiceRequests.css';

const ServiceRequests = () => {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showRequestModal, setShowRequestModal] = useState(false);

  // Mock service requests data
  const mockRequests = [
    {
      id: 'REQ001',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.johnson@email.com',
      customerPhone: '+1 (555) 123-4567',
      service: 'Professional House Cleaning',
      serviceType: 'Deep Cleaning',
      requestedDate: '2025-09-25',
      requestedTime: '10:00 AM',
      alternativeDate: '2025-09-26',
      alternativeTime: '2:00 PM',
      duration: '3-4 hours',
      address: '123 Oak Street, Manhattan, NY 10001',
      specialRequests: 'Please focus on kitchen and bathrooms. Use eco-friendly products only.',
      urgentService: false,
      estimatedPrice: 120,
      status: 'pending',
      createdAt: '2025-09-20T14:30:00Z',
      responseDeadline: '2025-09-22T14:30:00Z',
      customerRating: 4.8,
      previousCustomer: true
    },
    {
      id: 'REQ002',
      customerName: 'Mike Davis',
      customerEmail: 'mike.davis@email.com',
      customerPhone: '+1 (555) 987-6543',
      service: 'Office Cleaning',
      serviceType: 'Regular Cleaning',
      requestedDate: '2025-09-24',
      requestedTime: '6:00 PM',
      alternativeDate: null,
      alternativeTime: null,
      duration: '2-3 hours',
      address: '456 Business Ave, Suite 200, Brooklyn, NY 11201',
      specialRequests: 'After business hours only. Need to clean conference room and 3 offices.',
      urgentService: true,
      estimatedPrice: 180,
      status: 'accepted',
      createdAt: '2025-09-19T09:15:00Z',
      acceptedAt: '2025-09-19T10:30:00Z',
      responseDeadline: '2025-09-21T09:15:00Z',
      customerRating: 4.9,
      previousCustomer: false
    },
    {
      id: 'REQ003',
      customerName: 'Lisa Brown',
      customerEmail: 'lisa.brown@email.com',
      customerPhone: '+1 (555) 456-7890',
      service: 'Apartment Cleaning',
      serviceType: 'Move-out Cleaning',
      requestedDate: '2025-09-23',
      requestedTime: '9:00 AM',
      alternativeDate: '2025-09-24',
      alternativeTime: '11:00 AM',
      duration: '4-5 hours',
      address: '789 Pine Street, Apt 4B, Queens, NY 11375',
      specialRequests: 'Deep cleaning for security deposit return. Include oven and refrigerator cleaning.',
      urgentService: false,
      estimatedPrice: 200,
      status: 'declined',
      createdAt: '2025-09-18T16:45:00Z',
      declinedAt: '2025-09-18T17:20:00Z',
      declineReason: 'Fully booked for requested dates',
      responseDeadline: '2025-09-20T16:45:00Z',
      customerRating: 4.6,
      previousCustomer: true
    },
    {
      id: 'REQ004',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 321-0987',
      service: 'House Maintenance',
      serviceType: 'General Cleaning',
      requestedDate: '2025-09-22',
      requestedTime: '2:00 PM',
      alternativeDate: null,
      alternativeTime: null,
      duration: '2-3 hours',
      address: '321 Elm Drive, Staten Island, NY 10314',
      specialRequests: 'Regular weekly cleaning. Pet-friendly products preferred.',
      urgentService: false,
      estimatedPrice: 85,
      status: 'expired',
      createdAt: '2025-09-15T11:20:00Z',
      responseDeadline: '2025-09-17T11:20:00Z',
      customerRating: 4.3,
      previousCustomer: false
    },
    {
      id: 'REQ005',
      customerName: 'Emma Wilson',
      customerEmail: 'emma.wilson@email.com',
      customerPhone: '+1 (555) 654-3210',
      service: 'Commercial Cleaning',
      serviceType: 'Office Deep Clean',
      requestedDate: '2025-09-28',
      requestedTime: '7:00 PM',
      alternativeDate: '2025-09-29',
      alternativeTime: '8:00 PM',
      duration: '5-6 hours',
      address: '987 Corporate Plaza, Floor 15, Manhattan, NY 10005',
      specialRequests: 'Weekend cleaning for large office space. Need carpet cleaning included.',
      urgentService: false,
      estimatedPrice: 350,
      status: 'pending',
      createdAt: '2025-09-20T08:45:00Z',
      responseDeadline: '2025-09-22T08:45:00Z',
      customerRating: 5.0,
      previousCustomer: false
    }
  ];

  // Load requests on component mount
  useEffect(() => {
    const loadRequests = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setRequests(mockRequests);
      setFilteredRequests(mockRequests);
      setIsLoading(false);
    };
    loadRequests();
  }, []);

  // Filter requests based on status and search
  useEffect(() => {
    let filtered = requests;

    // Filter by status
    if (activeFilter !== 'all') {
      filtered = filtered.filter(request => request.status === activeFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(request =>
        request.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort by creation date (newest first)
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setFilteredRequests(filtered);
  }, [requests, activeFilter, searchTerm]);

  const getStatusConfig = (status) => {
    const configs = {
      'pending': { 
        class: 'status-pending', 
        text: 'Pending Response', 
        icon: '⏳',
        color: '#ff9800'
      },
      'accepted': { 
        class: 'status-accepted', 
        text: 'Accepted', 
        icon: '✅',
        color: '#4caf50'
      },
      'declined': { 
        class: 'status-declined', 
        text: 'Declined', 
        icon: '❌',
        color: '#f44336'
      },
      'expired': { 
        class: 'status-expired', 
        text: 'Expired', 
        icon: '⌛',
        color: '#9e9e9e'
      }
    };
    return configs[status] || configs['pending'];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getTimeUntilDeadline = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffMs = deadlineDate - now;
    const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
    
    if (diffHours <= 0) return 'Expired';
    if (diffHours <= 24) return `${diffHours}h left`;
    const diffDays = Math.ceil(diffHours / 24);
    return `${diffDays}d left`;
  };

  const handleRequestAction = async (action, request, data = {}) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedRequests = requests.map(req => {
        if (req.id === request.id) {
          switch (action) {
            case 'accept':
              return {
                ...req,
                status: 'accepted',
                acceptedAt: new Date().toISOString(),
                customMessage: data.message
              };
            case 'decline':
              return {
                ...req,
                status: 'declined',
                declinedAt: new Date().toISOString(),
                declineReason: data.reason,
                customMessage: data.message
              };
            case 'counter':
              return {
                ...req,
                counterOffer: {
                  price: data.price,
                  date: data.date,
                  time: data.time,
                  message: data.message
                }
              };
            default:
              return req;
          }
        }
        return req;
      });
      
      setRequests(updatedRequests);
      console.log(`${action} action completed for request ${request.id}`);
      
    } catch (error) {
      console.error(`Error ${action}ing request:`, error);
      alert(`Failed to ${action} request. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptRequest = (request) => {
    const message = prompt('Add a message for the customer (optional):');
    handleRequestAction('accept', request, { message });
  };

  const handleDeclineRequest = (request) => {
    const reason = prompt('Please provide a reason for declining:');
    if (reason) {
      const message = prompt('Add a message for the customer (optional):');
      handleRequestAction('decline', request, { reason, message });
    }
  };

  const handleCounterOffer = (request) => {
    const price = prompt(`Current price: $${request.estimatedPrice}. Enter your counter offer:`, request.estimatedPrice);
    if (price && !isNaN(price)) {
      const date = prompt('Propose alternative date (YYYY-MM-DD):', request.requestedDate);
      const time = prompt('Propose alternative time (HH:MM AM/PM):', request.requestedTime);
      const message = prompt('Add a message explaining your counter offer:');
      
      handleRequestAction('counter', request, { 
        price: parseFloat(price), 
        date, 
        time, 
        message 
      });
    }
  };

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setShowRequestModal(true);
  };

  const getRequestCounts = () => {
    return {
      all: requests.length,
      pending: requests.filter(r => r.status === 'pending').length,
      accepted: requests.filter(r => r.status === 'accepted').length,
      declined: requests.filter(r => r.status === 'declined').length,
      expired: requests.filter(r => r.status === 'expired').length
    };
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

  if (isLoading && requests.length === 0) {
    return (
      <div className="service-requests loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading service requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="service-requests">
      {/* Header */}
      <div className="requests-header">
        <h1>Service Requests</h1>
        <p>Manage incoming booking requests from customers</p>
      </div>

      {/* Search and Filters */}
      <div className="requests-controls">
        <div className="search-section">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search by customer name, service, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        <div className="filter-tabs">
          {Object.entries(getRequestCounts()).map(([status, count]) => (
            <button
              key={status}
              className={`filter-tab ${activeFilter === status ? 'active' : ''}`}
              onClick={() => setActiveFilter(status)}
            >
              {status === 'all' ? 'All Requests' : 
               status.charAt(0).toUpperCase() + status.slice(1)}
              <span className="count">({count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Requests List */}
      <div className="requests-content">
        {filteredRequests.length === 0 ? (
          <div className="no-requests">
            <div className="no-requests-icon">📋</div>
            <h3>No requests found</h3>
            <p>
              {searchTerm || activeFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'No service requests available at the moment'}
            </p>
          </div>
        ) : (
          <div className="requests-list">
            {filteredRequests.map(request => {
              const statusConfig = getStatusConfig(request.status);
              const timeLeft = request.status === 'pending' ? getTimeUntilDeadline(request.responseDeadline) : null;
              
              return (
                <div key={request.id} className={`request-card ${request.status}`}>
                  <div className="request-header">
                    <div className="customer-info">
                      <div className="customer-details">
                        <h3>{request.customerName}</h3>
                        <div className="customer-rating">
                          {renderStars(Math.floor(request.customerRating))}
                          <span className="rating-text">({request.customerRating})</span>
                          {request.previousCustomer && (
                            <span className="returning-customer">🔄 Returning Customer</span>
                          )}
                        </div>
                      </div>
                      {request.urgentService && (
                        <div className="urgent-badge">⚡ Urgent</div>
                      )}
                    </div>
                    
                    <div className="request-status">
                      <span className={`status-badge ${statusConfig.class}`}>
                        <span className="status-icon">{statusConfig.icon}</span>
                        {statusConfig.text}
                      </span>
                      {timeLeft && timeLeft !== 'Expired' && (
                        <div className="deadline-timer">
                          ⏰ {timeLeft}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="request-details">
                    <div className="service-info">
                      <h4>{request.service}</h4>
                      <p className="service-type">{request.serviceType}</p>
                    </div>

                    <div className="request-info-grid">
                      <div className="info-item">
                        <span className="label">📅 Requested Date:</span>
                        <span className="value">
                          {formatDate(request.requestedDate)} at {request.requestedTime}
                        </span>
                      </div>
                      
                      {request.alternativeDate && (
                        <div className="info-item">
                          <span className="label">📅 Alternative:</span>
                          <span className="value">
                            {formatDate(request.alternativeDate)} at {request.alternativeTime}
                          </span>
                        </div>
                      )}
                      
                      <div className="info-item">
                        <span className="label">⏱️ Duration:</span>
                        <span className="value">{request.duration}</span>
                      </div>
                      
                      <div className="info-item">
                        <span className="label">📍 Location:</span>
                        <span className="value">{request.address}</span>
                      </div>
                      
                      <div className="info-item">
                        <span className="label">💰 Estimated Price:</span>
                        <span className="value price">${request.estimatedPrice}</span>
                      </div>

                      <div className="info-item">
                        <span className="label">📝 Created:</span>
                        <span className="value">{formatDateTime(request.createdAt)}</span>
                      </div>
                    </div>

                    {request.specialRequests && (
                      <div className="special-requests">
                        <span className="label">📋 Special Requests:</span>
                        <p className="requests-text">{request.specialRequests}</p>
                      </div>
                    )}

                    {request.counterOffer && (
                      <div className="counter-offer">
                        <h5>💡 Counter Offer Sent</h5>
                        <p>Price: ${request.counterOffer.price}</p>
                        <p>Date: {request.counterOffer.date} at {request.counterOffer.time}</p>
                        {request.counterOffer.message && (
                          <p>Message: {request.counterOffer.message}</p>
                        )}
                      </div>
                    )}

                    {request.declineReason && (
                      <div className="decline-reason">
                        <span className="label">❌ Decline Reason:</span>
                        <p>{request.declineReason}</p>
                      </div>
                    )}
                  </div>

                  <div className="request-actions">
                    <button
                      className="btn-details"
                      onClick={() => handleViewDetails(request)}
                    >
                      View Details
                    </button>

                    {request.status === 'pending' && (
                      <>
                        <button
                          className="btn-accept"
                          onClick={() => handleAcceptRequest(request)}
                          disabled={isLoading}
                        >
                          Accept Request
                        </button>
                        <button
                          className="btn-counter"
                          onClick={() => handleCounterOffer(request)}
                          disabled={isLoading}
                        >
                          Counter Offer
                        </button>
                        <button
                          className="btn-decline"
                          onClick={() => handleDeclineRequest(request)}
                          disabled={isLoading}
                        >
                          Decline
                        </button>
                      </>
                    )}

                    {request.status === 'accepted' && (
                      <div className="accepted-actions">
                        <span className="accepted-text">✅ Request accepted</span>
                        <button className="btn-contact">Contact Customer</button>
                      </div>
                    )}

                    {request.status === 'declined' && (
                      <span className="declined-text">❌ Request declined</span>
                    )}

                    {request.status === 'expired' && (
                      <span className="expired-text">⌛ Request expired</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Request Details Modal */}
      {showRequestModal && selectedRequest && (
        <div className="modal-overlay" onClick={() => setShowRequestModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Request Details - {selectedRequest.id}</h2>
              <button
                className="modal-close"
                onClick={() => setShowRequestModal(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-sections">
                <div className="modal-section">
                  <h3>Customer Information</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Name:</strong>
                      <span>{selectedRequest.customerName}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Email:</strong>
                      <span>{selectedRequest.customerEmail}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Phone:</strong>
                      <span>{selectedRequest.customerPhone}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Rating:</strong>
                      <div className="rating-detail">
                        {renderStars(Math.floor(selectedRequest.customerRating))}
                        <span>({selectedRequest.customerRating})</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="modal-section">
                  <h3>Service Details</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Service:</strong>
                      <span>{selectedRequest.service}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Type:</strong>
                      <span>{selectedRequest.serviceType}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Duration:</strong>
                      <span>{selectedRequest.duration}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Estimated Price:</strong>
                      <span className="price">${selectedRequest.estimatedPrice}</span>
                    </div>
                  </div>
                </div>

                <div className="modal-section">
                  <h3>Schedule & Location</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Requested Date/Time:</strong>
                      <span>
                        {formatDate(selectedRequest.requestedDate)} at {selectedRequest.requestedTime}
                      </span>
                    </div>
                    {selectedRequest.alternativeDate && (
                      <div className="detail-item">
                        <strong>Alternative Date/Time:</strong>
                        <span>
                          {formatDate(selectedRequest.alternativeDate)} at {selectedRequest.alternativeTime}
                        </span>
                      </div>
                    )}
                    <div className="detail-item">
                      <strong>Address:</strong>
                      <span>{selectedRequest.address}</span>
                    </div>
                  </div>
                </div>

                {selectedRequest.specialRequests && (
                  <div className="modal-section">
                    <h3>Special Requests</h3>
                    <p className="special-requests-detail">
                      {selectedRequest.specialRequests}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn-secondary"
                onClick={() => setShowRequestModal(false)}
              >
                Close
              </button>
              {selectedRequest.status === 'pending' && (
                <div className="modal-actions">
                  <button
                    className="btn-accept"
                    onClick={() => {
                      handleAcceptRequest(selectedRequest);
                      setShowRequestModal(false);
                    }}
                  >
                    Accept Request
                  </button>
                  <button
                    className="btn-decline"
                    onClick={() => {
                      handleDeclineRequest(selectedRequest);
                      setShowRequestModal(false);
                    }}
                  >
                    Decline
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceRequests;
