import React, { useState, useEffect } from 'react';
import './Profile.css';

const VendorProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  // Profile data state
  const [profileData, setProfileData] = useState({
    // Personal Information
    businessName: 'CleanPro Services',
    ownerName: 'John Smith',
    email: 'john.smith@cleanpro.com',
    phone: '+1 (555) 123-4567',
    alternatePhone: '+1 (555) 987-6543',
    avatar: null,
    
    // Business Information
    businessType: 'LLC',
    yearEstablished: '2019',
    employeeCount: '5-10',
    businessLicense: 'BL123456789',
    taxId: 'TX987654321',
    insuranceNumber: 'INS456789123',
    
    // Address Information
    businessAddress: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'United States',
    
    // Service Information
    serviceCategories: ['Cleaning', 'Deep Cleaning', 'Office Cleaning'],
    serviceAreas: ['Manhattan', 'Brooklyn', 'Queens'],
    description: 'Professional cleaning services with over 5 years of experience. We provide residential and commercial cleaning services with eco-friendly products.',
    specializations: ['Eco-friendly cleaning', 'Post-construction cleanup', 'Move-in/Move-out cleaning'],
    
    // Pricing & Availability
    hourlyRate: 25,
    minimumBooking: 2,
    advanceNotice: 24,
    workingHours: {
      monday: { start: '08:00', end: '18:00', available: true },
      tuesday: { start: '08:00', end: '18:00', available: true },
      wednesday: { start: '08:00', end: '18:00', available: true },
      thursday: { start: '08:00', end: '18:00', available: true },
      friday: { start: '08:00', end: '18:00', available: true },
      saturday: { start: '09:00', end: '17:00', available: true },
      sunday: { start: '10:00', end: '16:00', available: false }
    },
    
    // Portfolio & Reviews
    completedJobs: 320,
    averageRating: 4.8,
    totalReviews: 245,
    verified: true,
    certifications: ['EPA Certified', 'OSHA Safety Certified', 'Green Seal Certified'],
    
    // Payment & Banking
    bankName: 'Chase Bank',
    accountType: 'Business Checking',
    routingNumber: '021000021',
    accountNumber: '****1234',
    paymentMethods: ['Credit Card', 'Bank Transfer', 'Cash'],
    
    // Emergency Contact
    emergencyContactName: 'Jane Smith',
    emergencyContactPhone: '+1 (555) 111-2222',
    emergencyContactRelation: 'Business Partner'
  });

  const [errors, setErrors] = useState({});
  const [originalData, setOriginalData] = useState({});

  // Service categories options
  const serviceOptions = [
    'Cleaning', 'Deep Cleaning', 'Office Cleaning', 'Carpet Cleaning',
    'Window Cleaning', 'Pressure Washing', 'Landscaping', 'Plumbing',
    'Electrical', 'HVAC', 'Handyman', 'Painting', 'Moving Services'
  ];

  // Service areas options
  const areaOptions = [
    'Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island',
    'Jersey City', 'Hoboken', 'Long Island City', 'Astoria'
  ];

  useEffect(() => {
    // Load profile data on component mount
    setOriginalData({ ...profileData });
  }, []);

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleWorkingHoursChange = (day, field, value) => {
    setProfileData(prev => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [day]: {
          ...prev.workingHours[day],
          [field]: value
        }
      }
    }));
  };

  const handleArrayChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: Array.isArray(value) ? value : [value]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!profileData.businessName.trim()) newErrors.businessName = 'Business name is required';
    if (!profileData.ownerName.trim()) newErrors.ownerName = 'Owner name is required';
    if (!profileData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!profileData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!profileData.businessAddress.trim()) newErrors.businessAddress = 'Business address is required';
    if (!profileData.city.trim()) newErrors.city = 'City is required';
    if (!profileData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    if (!profileData.description.trim()) newErrors.description = 'Business description is required';
    if (profileData.serviceCategories.length === 0) newErrors.serviceCategories = 'Select at least one service category';
    if (profileData.serviceAreas.length === 0) newErrors.serviceAreas = 'Select at least one service area';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Profile updated:', profileData);
      setOriginalData({ ...profileData });
      setIsEditing(false);
      
      // Show success message (you can implement a toast notification)
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setProfileData({ ...originalData });
    setErrors({});
    setIsEditing(false);
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileData(prev => ({
          ...prev,
          avatar: e.target.result
        }));
      };
      reader.readAsDataURL(file);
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
    <div className="vendor-profile-prof">
      {/* Header */}
      <div className="profile-header-prof">
        <div className="header-content-prof">
          <div className="profile-summary-prof">
            <div className="avatar-section-prof">
              <div className="avatar-container">
                {profileData.avatar ? (
                  <img src={profileData.avatar} alt="Profile" className="avatar" />
                ) : (
                  <div className="avatar-placeholder">
                    {profileData.businessName.charAt(0)}
                  </div>
                )}
                {profileData.verified && (
                  <div className="verified-badge">✓</div>
                )}
                {isEditing && (
                  <label className="avatar-upload">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      style={{ display: 'none' }}
                    />
                    <div className="upload-overlay">📷</div>
                  </label>
                )}
              </div>
            </div>
            
            <div className="profile-info-prof">
              <h1>{profileData.businessName}</h1>
              <p className="owner-name">Owner: {profileData.ownerName}</p>
              <div className="rating-section">
                {renderStars(Math.floor(profileData.averageRating))}
                <span className="rating-text">
                  {profileData.averageRating} ({profileData.totalReviews} reviews)
                </span>
              </div>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-value-prof">{profileData.completedJobs}</span>
                  <span className="stat-label-prof">Jobs Completed</span>
                </div>
                <div className="stat">
                  <span className="stat-value-prof">{profileData.yearEstablished}</span>
                  <span className="stat-label-prof">Year Established</span>
                </div>
                <div className="stat">
                  <span className="stat-value-prof">{profileData.employeeCount}</span>
                  <span className="stat-label-prof">Employees</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="header-actions">
            {!isEditing ? (
              <button 
                className="btn-primary"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button 
                  className="btn-secondary"
                  onClick={handleCancel}
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary"
                  onClick={handleSave}
                  disabled={isLoading}
                >
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs-prof">
        <button 
          className={`tab-prof ${activeTab === 'personal' ? 'active' : ''}`}
          onClick={() => setActiveTab('personal')}
        >
          Personal Info
        </button>
        <button 
          className={`tab-prof ${activeTab === 'business' ? 'active' : ''}`}
          onClick={() => setActiveTab('business')}
        >
          Business Details
        </button>
        <button 
          className={`tab-prof ${activeTab === 'services' ? 'active' : ''}`}
          onClick={() => setActiveTab('services')}
        >
          Services & Pricing
        </button>
        <button 
          className={`tab-prof ${activeTab === 'availability' ? 'active' : ''}`}
          onClick={() => setActiveTab('availability')}
        >
          Availability
        </button>
        <button 
          className={`tab-prof ${activeTab === 'payment' ? 'active' : ''}`}
          onClick={() => setActiveTab('payment')}
        >
          Payment Info
        </button>
      </div>

      {/* Tab Content */}
      <div className="profile-content">
        {/* Personal Information Tab */}
        {activeTab === 'personal' && (
          <div className="tab-content">
            <h2>Personal Information</h2>
            
            <div className="form-section">
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="businessName">Business Name *</label>
                  <input
                    type="text"
                    id="businessName"
                    value={profileData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                    disabled={!isEditing}
                    className={errors.businessName ? 'error' : ''}
                  />
                  {errors.businessName && <span className="error-message">{errors.businessName}</span>}
                </div>
                
                <div className="input-group">
                  <label htmlFor="ownerName">Owner Name *</label>
                  <input
                    type="text"
                    id="ownerName"
                    value={profileData.ownerName}
                    onChange={(e) => handleInputChange('ownerName', e.target.value)}
                    disabled={!isEditing}
                    className={errors.ownerName ? 'error' : ''}
                  />
                  {errors.ownerName && <span className="error-message">{errors.ownerName}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    value={profileData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!isEditing}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                
                <div className="input-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    disabled={!isEditing}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="alternatePhone">Alternate Phone</label>
                <input
                  type="tel"
                  id="alternatePhone"
                  value={profileData.alternatePhone}
                  onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                  disabled={!isEditing}
                />
              </div>

              <div className="input-group">
                <label htmlFor="businessAddress">Business Address *</label>
                <input
                  type="text"
                  id="businessAddress"
                  value={profileData.businessAddress}
                  onChange={(e) => handleInputChange('businessAddress', e.target.value)}
                  disabled={!isEditing}
                  className={errors.businessAddress ? 'error' : ''}
                />
                {errors.businessAddress && <span className="error-message">{errors.businessAddress}</span>}
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="city">City *</label>
                  <input
                    type="text"
                    id="city"
                    value={profileData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    disabled={!isEditing}
                    className={errors.city ? 'error' : ''}
                  />
                  {errors.city && <span className="error-message">{errors.city}</span>}
                </div>
                
                <div className="input-group">
                  <label htmlFor="state">State</label>
                  <input
                    type="text"
                    id="state"
                    value={profileData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="zipCode">ZIP Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    value={profileData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    disabled={!isEditing}
                    className={errors.zipCode ? 'error' : ''}
                  />
                  {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Business Details Tab */}
        {activeTab === 'business' && (
          <div className="tab-content">
            <h2>Business Details</h2>
            
            <div className="form-section">
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="businessType">Business Type</label>
                  <select
                    id="businessType"
                    value={profileData.businessType}
                    onChange={(e) => handleInputChange('businessType', e.target.value)}
                    disabled={!isEditing}
                  >
                    <option value="Sole Proprietorship">Sole Proprietorship</option>
                    <option value="LLC">LLC</option>
                    <option value="Corporation">Corporation</option>
                    <option value="Partnership">Partnership</option>
                  </select>
                </div>
                
                <div className="input-group">
                  <label htmlFor="yearEstablished">Year Established</label>
                  <input
                    type="number"
                    id="yearEstablished"
                    value={profileData.yearEstablished}
                    onChange={(e) => handleInputChange('yearEstablished', e.target.value)}
                    disabled={!isEditing}
                    min="1900"
                    max={new Date().getFullYear()}
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="employeeCount">Employee Count</label>
                  <select
                    id="employeeCount"
                    value={profileData.employeeCount}
                    onChange={(e) => handleInputChange('employeeCount', e.target.value)}
                    disabled={!isEditing}
                  >
                    <option value="1">Just me</option>
                    <option value="2-4">2-4 employees</option>
                    <option value="5-10">5-10 employees</option>
                    <option value="11-25">11-25 employees</option>
                    <option value="26-50">26-50 employees</option>
                    <option value="50+">50+ employees</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="businessLicense">Business License Number</label>
                  <input
                    type="text"
                    id="businessLicense"
                    value={profileData.businessLicense}
                    onChange={(e) => handleInputChange('businessLicense', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="taxId">Tax ID Number</label>
                  <input
                    type="text"
                    id="taxId"
                    value={profileData.taxId}
                    onChange={(e) => handleInputChange('taxId', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="insuranceNumber">Insurance Policy Number</label>
                <input
                  type="text"
                  id="insuranceNumber"
                  value={profileData.insuranceNumber}
                  onChange={(e) => handleInputChange('insuranceNumber', e.target.value)}
                  disabled={!isEditing}
                />
              </div>

              <div className="input-group">
                <label htmlFor="description">Business Description *</label>
                <textarea
                  id="description"
                  value={profileData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  disabled={!isEditing}
                  rows={4}
                  className={errors.description ? 'error' : ''}
                  placeholder="Describe your business, experience, and what makes you unique..."
                />
                {errors.description && <span className="error-message">{errors.description}</span>}
              </div>

              <div className="input-group">
                <label>Certifications</label>
                <div className="certifications-list">
                  {profileData.certifications.map((cert, index) => (
                    <div key={index} className="certification-item">
                      <span className="cert-icon">🏆</span>
                      <span className="cert-name">{cert}</span>
                      {isEditing && (
                        <button 
                          className="remove-cert"
                          onClick={() => {
                            const newCerts = profileData.certifications.filter((_, i) => i !== index);
                            handleInputChange('certifications', newCerts);
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button 
                      className="add-certification"
                      onClick={() => {
                        const newCert = prompt('Enter certification name:');
                        if (newCert) {
                          const newCerts = [...profileData.certifications, newCert];
                          handleInputChange('certifications', newCerts);
                        }
                      }}
                    >
                      + Add Certification
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Services & Pricing Tab */}
        {activeTab === 'services' && (
          <div className="tab-content">
            <h2>Services & Pricing</h2>
            
            <div className="form-section">
              <div className="input-group">
                <label>Service Categories *</label>
                <div className="checkbox-grid">
                  {serviceOptions.map(service => (
                    <label key={service} className="checkbox-item">
                      <input
                        type="checkbox"
                        checked={profileData.serviceCategories.includes(service)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            const newCategories = [...profileData.serviceCategories, service];
                            handleArrayChange('serviceCategories', newCategories);
                          } else {
                            const newCategories = profileData.serviceCategories.filter(cat => cat !== service);
                            handleArrayChange('serviceCategories', newCategories);
                          }
                        }}
                        disabled={!isEditing}
                      />
                      <span className="checkmark"></span>
                      {service}
                    </label>
                  ))}
                </div>
                {errors.serviceCategories && <span className="error-message">{errors.serviceCategories}</span>}
              </div>

              <div className="input-group">
                <label>Service Areas *</label>
                <div className="checkbox-grid">
                  {areaOptions.map(area => (
                    <label key={area} className="checkbox-item">
                      <input
                        type="checkbox"
                        checked={profileData.serviceAreas.includes(area)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            const newAreas = [...profileData.serviceAreas, area];
                            handleArrayChange('serviceAreas', newAreas);
                          } else {
                            const newAreas = profileData.serviceAreas.filter(a => a !== area);
                            handleArrayChange('serviceAreas', newAreas);
                          }
                        }}
                        disabled={!isEditing}
                      />
                      <span className="checkmark"></span>
                      {area}
                    </label>
                  ))}
                </div>
                {errors.serviceAreas && <span className="error-message">{errors.serviceAreas}</span>}
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="hourlyRate">Hourly Rate</label>
                  <div className="currency-input">
                    <span className="currency-symbol">$</span>
                    <input
                      type="number"
                      id="hourlyRate"
                      value={profileData.hourlyRate}
                      onChange={(e) => handleInputChange('hourlyRate', parseFloat(e.target.value) || 0)}
                      disabled={!isEditing}
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
                
                <div className="input-group">
                  <label htmlFor="minimumBooking">Minimum Booking (hours)</label>
                  <input
                    type="number"
                    id="minimumBooking"
                    value={profileData.minimumBooking}
                    onChange={(e) => handleInputChange('minimumBooking', parseInt(e.target.value) || 0)}
                    disabled={!isEditing}
                    min="1"
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="advanceNotice">Advance Notice (hours)</label>
                  <input
                    type="number"
                    id="advanceNotice"
                    value={profileData.advanceNotice}
                    onChange={(e) => handleInputChange('advanceNotice', parseInt(e.target.value) || 0)}
                    disabled={!isEditing}
                    min="1"
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Specializations</label>
                <div className="specializations-list">
                  {profileData.specializations.map((spec, index) => (
                    <div key={index} className="specialization-item">
                      <span className="spec-icon">🎯</span>
                      <span className="spec-name">{spec}</span>
                      {isEditing && (
                        <button 
                          className="remove-spec"
                          onClick={() => {
                            const newSpecs = profileData.specializations.filter((_, i) => i !== index);
                            handleInputChange('specializations', newSpecs);
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                  {isEditing && (
                    <button 
                      className="add-specialization"
                      onClick={() => {
                        const newSpec = prompt('Enter specialization:');
                        if (newSpec) {
                          const newSpecs = [...profileData.specializations, newSpec];
                          handleInputChange('specializations', newSpecs);
                        }
                      }}
                    >
                      + Add Specialization
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Availability Tab */}
        {activeTab === 'availability' && (
          <div className="tab-content">
            <h2>Working Hours & Availability</h2>
            
            <div className="form-section">
              <div className="working-hours">
                {Object.entries(profileData.workingHours).map(([day, hours]) => (
                  <div key={day} className="day-schedule">
                    <div className="day-header">
                      <label className="day-checkbox">
                        <input
                          type="checkbox"
                          checked={hours.available}
                          onChange={(e) => handleWorkingHoursChange(day, 'available', e.target.checked)}
                          disabled={!isEditing}
                        />
                        <span className="checkmark"></span>
                        <span className="day-name">{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                      </label>
                    </div>
                    
                    {hours.available && (
                      <div className="time-inputs">
                        <div className="time-group">
                          <label>Start Time</label>
                          <input
                            type="time"
                            value={hours.start}
                            onChange={(e) => handleWorkingHoursChange(day, 'start', e.target.value)}
                            disabled={!isEditing}
                          />
                        </div>
                        <div className="time-group">
                          <label>End Time</label>
                          <input
                            type="time"
                            value={hours.end}
                            onChange={(e) => handleWorkingHoursChange(day, 'end', e.target.value)}
                            disabled={!isEditing}
                          />
                        </div>
                      </div>
                    )}
                    
                    {!hours.available && (
                      <div className="unavailable-indicator">
                        <span>Unavailable</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Payment Information Tab */}
        {activeTab === 'payment' && (
          <div className="tab-content">
            <h2>Payment & Banking Information</h2>
            
            <div className="form-section">
              <h3>Banking Details</h3>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="bankName">Bank Name</label>
                  <input
                    type="text"
                    id="bankName"
                    value={profileData.bankName}
                    onChange={(e) => handleInputChange('bankName', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="accountType">Account Type</label>
                  <select
                    id="accountType"
                    value={profileData.accountType}
                    onChange={(e) => handleInputChange('accountType', e.target.value)}
                    disabled={!isEditing}
                  >
                    <option value="Business Checking">Business Checking</option>
                    <option value="Business Savings">Business Savings</option>
                    <option value="Personal Checking">Personal Checking</option>
                    <option value="Personal Savings">Personal Savings</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="routingNumber">Routing Number</label>
                  <input
                    type="text"
                    id="routingNumber"
                    value={profileData.routingNumber}
                    onChange={(e) => handleInputChange('routingNumber', e.target.value)}
                    disabled={!isEditing}
                    maxLength="9"
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="accountNumber">Account Number</label>
                  <input
                    type="text"
                    id="accountNumber"
                    value={profileData.accountNumber}
                    onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Accepted Payment Methods</label>
                <div className="payment-methods">
                  {['Credit Card', 'Debit Card', 'Bank Transfer', 'Cash', 'Check', 'PayPal'].map(method => (
                    <label key={method} className="checkbox-item">
                      <input
                        type="checkbox"
                        checked={profileData.paymentMethods.includes(method)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            const newMethods = [...profileData.paymentMethods, method];
                            handleArrayChange('paymentMethods', newMethods);
                          } else {
                            const newMethods = profileData.paymentMethods.filter(m => m !== method);
                            handleArrayChange('paymentMethods', newMethods);
                          }
                        }}
                        disabled={!isEditing}
                      />
                      <span className="checkmark"></span>
                      {method}
                    </label>
                  ))}
                </div>
              </div>

              <h3>Emergency Contact</h3>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="emergencyContactName">Contact Name</label>
                  <input
                    type="text"
                    id="emergencyContactName"
                    value={profileData.emergencyContactName}
                    onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="emergencyContactPhone">Contact Phone</label>
                  <input
                    type="tel"
                    id="emergencyContactPhone"
                    value={profileData.emergencyContactPhone}
                    onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="emergencyContactRelation">Relationship</label>
                  <input
                    type="text"
                    id="emergencyContactRelation"
                    value={profileData.emergencyContactRelation}
                    onChange={(e) => handleInputChange('emergencyContactRelation', e.target.value)}
                    disabled={!isEditing}
                    placeholder="e.g., Business Partner, Spouse"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorProfile;
