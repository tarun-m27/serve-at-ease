import React, { useState, useEffect } from 'react';
import './Booking.css';

const Booking = ({ serviceId, onBookingComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [serviceDetails, setServiceDetails] = useState(null);
  
  // Form state
  const [bookingData, setBookingData] = useState({
    // Step 1: Service & Date/Time
    selectedDate: '',
    selectedTime: '',
    serviceType: 'standard',
    
    // Step 2: Contact Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Step 3: Address & Additional Details
    address: '',
    city: '',
    zipCode: '',
    specialInstructions: '',
    
    // Step 4: Payment
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    
    // Additional options
    urgentService: false,
    recurringService: false,
    recurringFrequency: 'weekly'
  });

  const [errors, setErrors] = useState({});

  // Mock service data - Replace with API call
  useEffect(() => {
    const mockService = {
      id: serviceId || 1,
      title: 'Professional House Cleaning',
      vendor: 'CleanPro Services',
      basePrice: 75,
      duration: '2-3 hours',
      image: '/api/placeholder/400/200',
      description: 'Deep cleaning service for your entire home',
      serviceTypes: [
        { id: 'standard', name: 'Standard Cleaning', price: 75, duration: '2-3 hours' },
        { id: 'deep', name: 'Deep Cleaning', price: 120, duration: '3-4 hours' },
        { id: 'eco', name: 'Eco-Friendly Cleaning', price: 90, duration: '2-3 hours' }
      ]
    };
    setServiceDetails(mockService);
  }, [serviceId]);

  const totalSteps = 4;

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get maximum date (30 days from today)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  // Calculate total price
  const calculateTotalPrice = () => {
    if (!serviceDetails) return 0;
    
    const selectedServiceType = serviceDetails.serviceTypes.find(
      type => type.id === bookingData.serviceType
    );
    let total = selectedServiceType ? selectedServiceType.price : serviceDetails.basePrice;
    
    if (bookingData.urgentService) {
      total += total * 0.3; // 30% surcharge for urgent service
    }
    
    return total;
  };

  // Validation functions
  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 1:
        if (!bookingData.selectedDate) newErrors.selectedDate = 'Date is required';
        if (!bookingData.selectedTime) newErrors.selectedTime = 'Time is required';
        break;
      
      case 2:
        if (!bookingData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!bookingData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!bookingData.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.email)) {
          newErrors.email = 'Invalid email format';
        }
        if (!bookingData.phone.trim()) newErrors.phone = 'Phone number is required';
        else if (!/^\+?[\d\s-()]{10,}$/.test(bookingData.phone)) {
          newErrors.phone = 'Invalid phone number format';
        }
        break;
      
      case 3:
        if (!bookingData.address.trim()) newErrors.address = 'Address is required';
        if (!bookingData.city.trim()) newErrors.city = 'City is required';
        if (!bookingData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
        break;
      
      case 4:
        if (bookingData.paymentMethod === 'card') {
          if (!bookingData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
          else if (!/^\d{13,19}$/.test(bookingData.cardNumber.replace(/\s/g, ''))) {
            newErrors.cardNumber = 'Invalid card number';
          }
          if (!bookingData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
          if (!bookingData.cvv.trim()) newErrors.cvv = 'CVV is required';
          else if (!/^\d{3,4}$/.test(bookingData.cvv)) {
            newErrors.cvv = 'Invalid CVV';
          }
          if (!bookingData.nameOnCard.trim()) newErrors.nameOnCard = 'Name on card is required';
        }
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleInputChange = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Navigation functions
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Handle final booking submission
  const handleBookingSubmit = async () => {
    if (!validateStep(currentStep)) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const bookingResult = {
        bookingId: 'BK' + Date.now(),
        service: serviceDetails.title,
        vendor: serviceDetails.vendor,
        date: bookingData.selectedDate,
        time: bookingData.selectedTime,
        total: calculateTotalPrice(),
        status: 'confirmed'
      };
      
      console.log('Booking submitted:', bookingResult);
      
      if (onBookingComplete) {
        onBookingComplete(bookingResult);
      }
      
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Format card number with spaces
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  if (!serviceDetails) {
    return (
      <div className="booking-container loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading booking form...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-container">
      {/* Header */}
      <div className="booking-header">
        <h1>Book Your Service</h1>
        <div className="service-info">
          <img src={serviceDetails.image} alt={serviceDetails.title} />
          <div className="service-details">
            <h2>{serviceDetails.title}</h2>
            <p className="vendor">by {serviceDetails.vendor}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className={`progress-step ${currentStep >= step ? 'active' : ''}`}>
            <div className="step-number">{step}</div>
            <div className="step-label">
              {step === 1 && 'Service & Time'}
              {step === 2 && 'Contact Info'}
              {step === 3 && 'Address & Details'}
              {step === 4 && 'Payment'}
            </div>
          </div>
        ))}
      </div>

      {/* Form Steps */}
      <div className="booking-form">
        {/* Step 1: Service Selection & Date/Time */}
        {currentStep === 1 && (
          <div className="form-step">
            <h3>Select Service & Time</h3>
            
            {/* Service Type Selection */}
            <div className="service-types">
              <label className="section-label">Service Type</label>
              <div className="service-options">
                {serviceDetails.serviceTypes.map((type) => (
                  <div 
                    key={type.id}
                    className={`service-option ${bookingData.serviceType === type.id ? 'selected' : ''}`}
                    onClick={() => handleInputChange('serviceType', type.id)}
                  >
                    <div className="option-header">
                      <h4>{type.name}</h4>
                      <span className="price">${type.price}</span>
                    </div>
                    <p className="duration">Duration: {type.duration}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div className="input-group">
              <label htmlFor="selectedDate">Select Date</label>
              <input
                type="date"
                id="selectedDate"
                value={bookingData.selectedDate}
                min={getMinDate()}
                max={getMaxDate()}
                onChange={(e) => handleInputChange('selectedDate', e.target.value)}
                className={errors.selectedDate ? 'error' : ''}
              />
              {errors.selectedDate && <span className="error-message">{errors.selectedDate}</span>}
            </div>

            {/* Time Selection - Updated to normal time input */}
            <div className="input-group">
              <label htmlFor="selectedTime">Select Time</label>
              <input
                type="time"
                id="selectedTime"
                value={bookingData.selectedTime}
                min="08:00"
                max="18:00"
                step="1800" // 30-minute intervals
                onChange={(e) => handleInputChange('selectedTime', e.target.value)}
                className={errors.selectedTime ? 'error' : ''}
              />
              {errors.selectedTime && <span className="error-message">{errors.selectedTime}</span>}
              <small className="input-help">Service hours: 8:00 AM - 6:00 PM</small>
            </div>

            {/* Additional Options */}
            <div className="additional-options">
              <label className="checkbox-group">
                <input
                  type="checkbox"
                  checked={bookingData.urgentService}
                  onChange={(e) => handleInputChange('urgentService', e.target.checked)}
                />
                <span className="checkmark"></span>
                Urgent Service (+30% surcharge)
              </label>
              
              <label className="checkbox-group">
                <input
                  type="checkbox"
                  checked={bookingData.recurringService}
                  onChange={(e) => handleInputChange('recurringService', e.target.checked)}
                />
                <span className="checkmark"></span>
                Recurring Service
              </label>
              
              {bookingData.recurringService && (
                <select
                  value={bookingData.recurringFrequency}
                  onChange={(e) => handleInputChange('recurringFrequency', e.target.value)}
                  className="frequency-select"
                >
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              )}
            </div>
          </div>
        )}

        {/* Step 2: Contact Information */}
        {currentStep === 2 && (
          <div className="form-step">
            <h3>Contact Information</h3>
            
            <div className="form-row">
              <div className="input-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  value={bookingData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className={errors.firstName ? 'error' : ''}
                  placeholder="Enter your first name"
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>
              
              <div className="input-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  value={bookingData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className={errors.lastName ? 'error' : ''}
                  placeholder="Enter your last name"
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={bookingData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={errors.email ? 'error' : ''}
                placeholder="Enter your email address"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                value={bookingData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className={errors.phone ? 'error' : ''}
                placeholder="Enter your phone number"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          </div>
        )}

        {/* Step 3: Address & Additional Details */}
        {currentStep === 3 && (
          <div className="form-step">
            <h3>Service Location & Details</h3>
            
            <div className="input-group">
              <label htmlFor="address">Street Address</label>
              <input
                type="text"
                id="address"
                value={bookingData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className={errors.address ? 'error' : ''}
                placeholder="Enter your street address"
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="input-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  value={bookingData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className={errors.city ? 'error' : ''}
                  placeholder="Enter your city"
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
              
              <div className="input-group">
                <label htmlFor="zipCode">ZIP Code</label>
                <input
                  type="text"
                  id="zipCode"
                  value={bookingData.zipCode}
                  onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  className={errors.zipCode ? 'error' : ''}
                  placeholder="Enter ZIP code"
                />
                {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="specialInstructions">Special Instructions (Optional)</label>
              <textarea
                id="specialInstructions"
                value={bookingData.specialInstructions}
                onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                placeholder="Any special instructions or notes for the service provider..."
                rows={4}
              />
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {currentStep === 4 && (
          <div className="form-step">
            <h3>Payment Information</h3>
            
            {/* Payment Method Selection */}
            <div className="payment-methods">
              <label className="section-label">Payment Method</label>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={bookingData.paymentMethod === 'card'}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  />
                  <span className="radio-checkmark"></span>
                  Credit/Debit Card
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={bookingData.paymentMethod === 'cash'}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  />
                  <span className="radio-checkmark"></span>
                  Cash on Delivery
                </label>
              </div>
            </div>

            {/* Card Details (if card payment selected) */}
            {bookingData.paymentMethod === 'card' && (
              <div className="card-details">
                <div className="input-group">
                  <label htmlFor="cardNumber">Card Number</label>
                  <input
                    type="text"
                    id="cardNumber"
                    value={bookingData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e.target.value))}
                    className={errors.cardNumber ? 'error' : ''}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <input
                      type="text"
                      id="expiryDate"
                      value={bookingData.expiryDate}
                      onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                      className={errors.expiryDate ? 'error' : ''}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
                  </div>
                  
                  <div className="input-group">
                    <label htmlFor="cvv">CVV</label>
                    <input
                      type="text"
                      id="cvv"
                      value={bookingData.cvv}
                      onChange={(e) => handleInputChange('cvv', e.target.value)}
                      className={errors.cvv ? 'error' : ''}
                      placeholder="123"
                      maxLength={4}
                    />
                    {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                  </div>
                </div>

                <div className="input-group">
                  <label htmlFor="nameOnCard">Name on Card</label>
                  <input
                    type="text"
                    id="nameOnCard"
                    value={bookingData.nameOnCard}
                    onChange={(e) => handleInputChange('nameOnCard', e.target.value)}
                    className={errors.nameOnCard ? 'error' : ''}
                    placeholder="Enter name as shown on card"
                  />
                  {errors.nameOnCard && <span className="error-message">{errors.nameOnCard}</span>}
                </div>
              </div>
            )}

            {/* Booking Summary */}
            <div className="booking-summary">
              <h4>Booking Summary</h4>
              <div className="summary-item">
                <span>Service:</span>
                <span>{serviceDetails.serviceTypes.find(t => t.id === bookingData.serviceType)?.name}</span>
              </div>
              <div className="summary-item">
                <span>Date & Time:</span>
                <span>{bookingData.selectedDate} at {bookingData.selectedTime}</span>
              </div>
              <div className="summary-item">
                <span>Base Price:</span>
                <span>${serviceDetails.serviceTypes.find(t => t.id === bookingData.serviceType)?.price}</span>
              </div>
              {bookingData.urgentService && (
                <div className="summary-item">
                  <span>Urgent Service (30%):</span>
                  <span>${(serviceDetails.serviceTypes.find(t => t.id === bookingData.serviceType)?.price * 0.3).toFixed(2)}</span>
                </div>
              )}
              <div className="summary-total">
                <span>Total Amount:</span>
                <span>${calculateTotalPrice().toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="form-navigation">
        <button 
          type="button" 
          className="btn-secondary"
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          Previous
        </button>
        
        <div className="nav-info">
          Step {currentStep} of {totalSteps}
        </div>
        
        {currentStep < totalSteps ? (
          <button 
            type="button" 
            className="btn-primary"
            onClick={nextStep}
          >
            Next
          </button>
        ) : (
          <button 
            type="button" 
            className="btn-primary btn-book"
            onClick={handleBookingSubmit}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : `Book Now - $${calculateTotalPrice().toFixed(2)}`}
          </button>
        )}
      </div>
    </div>
  );
};

export default Booking;
