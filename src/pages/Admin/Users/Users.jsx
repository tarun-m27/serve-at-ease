import React, { useState, useEffect } from 'react';
import './Users.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'create', 'edit', 'view', 'ban'
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'customer',
    status: 'active',
    phone: '',
    address: '',
    joinedDate: new Date().toISOString().split('T')[0]
  });

  // Mock user data
  const mockUsers = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      role: 'customer',
      status: 'active',
      phone: '+1 (555) 123-4567',
      address: '123 Main St, New York, NY',
      avatar: null,
      joinedDate: '2024-01-15',
      lastLogin: '2025-09-19T10:30:00Z',
      totalBookings: 23,
      totalSpent: 1450.00,
      verified: true
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      role: 'vendor',
      status: 'active',
      phone: '+1 (555) 987-6543',
      address: '456 Oak Ave, Brooklyn, NY',
      avatar: null,
      joinedDate: '2023-11-22',
      lastLogin: '2025-09-20T08:15:00Z',
      totalBookings: 156,
      totalEarnings: 12800.00,
      rating: 4.8,
      verified: true
    },
    {
      id: 3,
      name: 'Mike Davis',
      email: 'mike.davis@email.com',
      role: 'customer',
      status: 'suspended',
      phone: '+1 (555) 456-7890',
      address: '789 Pine St, Queens, NY',
      avatar: null,
      joinedDate: '2024-03-08',
      lastLogin: '2025-09-15T14:22:00Z',
      totalBookings: 5,
      totalSpent: 320.00,
      verified: false,
      suspensionReason: 'Multiple policy violations'
    },
    {
      id: 4,
      name: 'Emily Chen',
      email: 'emily.chen@email.com',
      role: 'vendor',
      status: 'pending',
      phone: '+1 (555) 321-0987',
      address: '321 Elm Dr, Manhattan, NY',
      avatar: null,
      joinedDate: '2025-09-18',
      lastLogin: '2025-09-20T16:45:00Z',
      totalBookings: 0,
      totalEarnings: 0,
      rating: null,
      verified: false
    },
    {
      id: 5,
      name: 'Robert Wilson',
      email: 'robert.wilson@email.com',
      role: 'customer',
      status: 'inactive',
      phone: '+1 (555) 654-3210',
      address: '654 Maple Ln, Bronx, NY',
      avatar: null,
      joinedDate: '2023-08-12',
      lastLogin: '2024-12-10T11:30:00Z',
      totalBookings: 12,
      totalSpent: 890.00,
      verified: true
    },
    {
      id: 6,
      name: 'Admin User',
      email: 'admin@serveatease.com',
      role: 'admin',
      status: 'active',
      phone: '+1 (555) 000-1234',
      address: 'Administrative Office',
      avatar: null,
      joinedDate: '2023-01-01',
      lastLogin: '2025-09-20T23:00:00Z',
      totalBookings: 0,
      totalSpent: 0,
      verified: true
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadUsers = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUsers(mockUsers);
      setFilteredUsers(mockUsers);
      setIsLoading(false);
    };
    loadUsers();
  }, []);

  // Filter and search users
  useEffect(() => {
    let filtered = users;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.includes(searchTerm)
      );
    }

    // Apply role filter
    if (filterRole !== 'all') {
      filtered = filtered.filter(user => user.role === filterRole);
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(user => user.status === filterStatus);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'joinedDate' || sortBy === 'lastLogin') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [users, searchTerm, filterRole, filterStatus, sortBy, sortOrder]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const handleSelectUser = (userId) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === currentUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(currentUsers.map(user => user.id));
    }
  };

  const openModal = (type, user = null) => {
    setModalType(type);
    setSelectedUser(user);
    if (type === 'create') {
      setFormData({
        name: '',
        email: '',
        role: 'customer',
        status: 'active',
        phone: '',
        address: '',
        joinedDate: new Date().toISOString().split('T')[0]
      });
    } else if (type === 'edit' && user) {
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        phone: user.phone,
        address: user.address,
        joinedDate: user.joinedDate
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setSelectedUser(null);
    setFormData({
      name: '',
      email: '',
      role: 'customer',
      status: 'active',
      phone: '',
      address: '',
      joinedDate: new Date().toISOString().split('T')[0]
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (modalType === 'create') {
        const newUser = {
          id: users.length + 1,
          ...formData,
          avatar: null,
          lastLogin: new Date().toISOString(),
          totalBookings: 0,
          totalSpent: 0,
          totalEarnings: 0,
          verified: false
        };
        setUsers(prev => [...prev, newUser]);
        console.log('User created:', newUser);
      } else if (modalType === 'edit') {
        const updatedUsers = users.map(user =>
          user.id === selectedUser.id ? { ...user, ...formData } : user
        );
        setUsers(updatedUsers);
        console.log('User updated:', { ...selectedUser, ...formData });
      }

      closeModal();
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Failed to save user. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserAction = async (action, userId) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedUsers = users.map(user => {
        if (user.id === userId) {
          switch (action) {
            case 'activate':
              return { ...user, status: 'active' };
            case 'suspend':
              return { ...user, status: 'suspended' };
            case 'ban':
              return { ...user, status: 'banned' };
            case 'verify':
              return { ...user, verified: true };
            case 'delete':
              return null;
            default:
              return user;
          }
        }
        return user;
      }).filter(Boolean);

      if (action === 'delete') {
        setUsers(updatedUsers);
      } else {
        setUsers(updatedUsers);
      }

      console.log(`User ${action} action completed for user ID: ${userId}`);
    } catch (error) {
      console.error(`Error ${action}ing user:`, error);
      alert(`Failed to ${action} user. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusConfig = (status) => {
    const configs = {
      'active': { class: 'status-active', text: 'Active', icon: '✓' },
      'pending': { class: 'status-pending', text: 'Pending', icon: '⏳' },
      'suspended': { class: 'status-suspended', text: 'Suspended', icon: '⏸️' },
      'inactive': { class: 'status-inactive', text: 'Inactive', icon: '💤' },
      'banned': { class: 'status-banned', text: 'Banned', icon: '🚫' }
    };
    return configs[status] || configs['active'];
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  if (isLoading && users.length === 0) {
    return (
      <div className="admin-users loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-users">
      {/* Header */}
      <div className="users-header">
        <div className="header-content">
          <h1>User Management</h1>
          <p>Manage customers, vendors, and administrators</p>
          <button 
            className="btn-primary"
            onClick={() => openModal('create')}
          >
            Add New User
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="users-controls">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search users by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-section">
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customers</option>
            <option value="vendor">Vendors</option>
            <option value="admin">Admins</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
            <option value="inactive">Inactive</option>
            <option value="banned">Banned</option>
          </select>

          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field);
              setSortOrder(order);
            }}
            className="filter-select"
          >
            <option value="joinedDate-desc">Newest First</option>
            <option value="joinedDate-asc">Oldest First</option>
            <option value="name-asc">Name A-Z</option>
            <option value="name-desc">Name Z-A</option>
            <option value="lastLogin-desc">Recent Activity</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="users-table-container">
        <div className="table-header">
          <div className="bulk-actions">
            <input
              type="checkbox"
              checked={selectedUsers.length === currentUsers.length && currentUsers.length > 0}
              onChange={handleSelectAll}
            />
            {selectedUsers.length > 0 && (
              <div className="bulk-action-buttons">
                <button className="btn-bulk">Activate Selected</button>
                <button className="btn-bulk">Suspend Selected</button>
                <button className="btn-bulk danger">Delete Selected</button>
              </div>
            )}
          </div>
          <div className="results-info">
            Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredUsers.length)} of {filteredUsers.length} users
          </div>
        </div>

        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th width="40px">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === currentUsers.length && currentUsers.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th onClick={() => handleSort('name')} className="sortable">
                  Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Email</th>
                <th>Role</th>
                <th onClick={() => handleSort('status')} className="sortable">
                  Status {sortBy === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('joinedDate')} className="sortable">
                  Joined {sortBy === 'joinedDate' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('lastLogin')} className="sortable">
                  Last Login {sortBy === 'lastLogin' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Stats</th>
                <th width="120px">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map(user => {
                const statusConfig = getStatusConfig(user.status);
                return (
                  <tr key={user.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.id)}
                        onChange={() => handleSelectUser(user.id)}
                      />
                    </td>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">
                          {user.avatar ? (
                            <img src={user.avatar} alt={user.name} />
                          ) : (
                            <div className="avatar-placeholder">
                              {user.name.charAt(0)}
                            </div>
                          )}
                          {user.verified && <div className="verified-badge">✓</div>}
                        </div>
                        <div className="user-details">
                          <div className="user-name">{user.name}</div>
                          <div className="user-phone">{user.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge role-${user.role}`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${statusConfig.class}`}>
                        <span className="status-icon">{statusConfig.icon}</span>
                        {statusConfig.text}
                      </span>
                    </td>
                    <td>{formatDate(user.joinedDate)}</td>
                    <td>{formatDateTime(user.lastLogin)}</td>
                    <td>
                      {user.role === 'customer' && (
                        <div className="user-stats">
                          <div>{user.totalBookings} bookings</div>
                          <div>{formatCurrency(user.totalSpent)}</div>
                        </div>
                      )}
                      {user.role === 'vendor' && (
                        <div className="user-stats">
                          <div>{user.totalBookings} jobs</div>
                          <div>{formatCurrency(user.totalEarnings || 0)}</div>
                          {user.rating && <div>⭐ {user.rating}</div>}
                        </div>
                      )}
                      {user.role === 'admin' && (
                        <div className="user-stats">
                          <div>Admin User</div>
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-action view"
                          onClick={() => openModal('view', user)}
                          title="View Details"
                        >
                          👁️
                        </button>
                        <button
                          className="btn-action edit"
                          onClick={() => openModal('edit', user)}
                          title="Edit User"
                        >
                          ✏️
                        </button>
                        <div className="dropdown">
                          <button className="btn-action more" title="More Actions">⋮</button>
                          <div className="dropdown-menu">
                            {user.status === 'suspended' ? (
                              <button onClick={() => handleUserAction('activate', user.id)}>
                                Activate
                              </button>
                            ) : (
                              <button onClick={() => handleUserAction('suspend', user.id)}>
                                Suspend
                              </button>
                            )}
                            {!user.verified && (
                              <button onClick={() => handleUserAction('verify', user.id)}>
                                Verify
                              </button>
                            )}
                            <button
                              onClick={() => handleUserAction('ban', user.id)}
                              className="danger"
                            >
                              Ban User
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm('Are you sure you want to delete this user?')) {
                                  handleUserAction('delete', user.id);
                                }
                              }}
                              className="danger"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="pagination-btn"
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`pagination-btn ${currentPage === index + 1 ? 'active' : ''}`}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="pagination-btn"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {modalType === 'create' && 'Create New User'}
                {modalType === 'edit' && 'Edit User'}
                {modalType === 'view' && 'User Details'}
              </h2>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>

            <div className="modal-body">
              {modalType === 'view' && selectedUser && (
                <div className="user-details-view">
                  <div className="user-avatar-large">
                    {selectedUser.avatar ? (
                      <img src={selectedUser.avatar} alt={selectedUser.name} />
                    ) : (
                      <div className="avatar-placeholder-large">
                        {selectedUser.name.charAt(0)}
                      </div>
                    )}
                    {selectedUser.verified && <div className="verified-badge-large">✓</div>}
                  </div>
                  
                  <div className="user-info-grid">
                    <div className="info-item">
                      <label>Name:</label>
                      <span>{selectedUser.name}</span>
                    </div>
                    <div className="info-item">
                      <label>Email:</label>
                      <span>{selectedUser.email}</span>
                    </div>
                    <div className="info-item">
                      <label>Phone:</label>
                      <span>{selectedUser.phone}</span>
                    </div>
                    <div className="info-item">
                      <label>Role:</label>
                      <span className={`role-badge role-${selectedUser.role}`}>
                        {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}
                      </span>
                    </div>
                    <div className="info-item">
                      <label>Status:</label>
                      <span className={`status-badge ${getStatusConfig(selectedUser.status).class}`}>
                        {getStatusConfig(selectedUser.status).text}
                      </span>
                    </div>
                    <div className="info-item">
                      <label>Address:</label>
                      <span>{selectedUser.address}</span>
                    </div>
                    <div className="info-item">
                      <label>Joined:</label>
                      <span>{formatDate(selectedUser.joinedDate)}</span>
                    </div>
                    <div className="info-item">
                      <label>Last Login:</label>
                      <span>{formatDateTime(selectedUser.lastLogin)}</span>
                    </div>
                  </div>

                  {selectedUser.suspensionReason && (
                    <div className="suspension-info">
                      <label>Suspension Reason:</label>
                      <p>{selectedUser.suspensionReason}</p>
                    </div>
                  )}
                </div>
              )}

              {(modalType === 'create' || modalType === 'edit') && (
                <form onSubmit={handleFormSubmit} className="user-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Name *</label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="role">Role *</label>
                      <select
                        id="role"
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        required
                      >
                        <option value="customer">Customer</option>
                        <option value="vendor">Vendor</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="status">Status *</label>
                      <select
                        id="status"
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        required
                      >
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="suspended">Suspended</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="address">Address</label>
                    <textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      rows={3}
                    />
                  </div>

                  <div className="modal-actions">
                    <button type="button" className="btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary" disabled={isLoading}>
                      {isLoading ? 'Saving...' : modalType === 'create' ? 'Create User' : 'Update User'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
