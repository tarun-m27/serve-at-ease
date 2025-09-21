import React, { useState, useEffect } from 'react';
import './Login.css';

const Auth = ({ onAuthSuccess, initialMode = 'login' }) => {
  const [authMode, setAuthMode] = useState(initialMode); // 'login' or 'signup'
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form data state
  const [formData, setFormData] = useState({
    // Login fields
    email: '',
    password: '',
    rememberMe: false,
    
    // Signup fields
    firstName: '',
    lastName: '',
    confirmPassword: '',
    userType: 'customer', // customer, vendor, admin
    phone: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Reset form when switching modes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      confirmPassword: '',
      phone: '',
      rememberMe: false,
      agreeTerms: false
    }));
    setErrors({});
    setTouched({});
  }, [authMode]);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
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

  // Handle input blur for validation
  const handleInputBlur = (field) => {
    setTouched(prev => ({
      ...prev,
      [field]: true
    }));
    validateField(field, formData[field]);
  };

  // Validate individual field
  const validateField = (field, value) => {
    let error = '';

    switch (field) {
      case 'email':
        if (!value.trim()) {
          error = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Invalid email format';
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        } 
        break;

      case 'confirmPassword':
        if (authMode === 'signup') {
          if (!value) {
            error = 'Please confirm your password';
          } else if (value !== formData.password) {
            error = 'Passwords do not match';
          }
        }
        break;

      case 'firstName':
        if (authMode === 'signup' && !value.trim()) {
          error = 'First name is required';
        }
        break;

      case 'lastName':
        if (authMode === 'signup' && !value.trim()) {
          error = 'Last name is required';
        }
        break;

      case 'phone':
        if (authMode === 'signup' && formData.userType === 'vendor') {
          if (!value.trim()) {
            error = 'Phone number is required for vendors';
          } else if (!/^\+?[\d\s-()]{10,}$/.test(value)) {
            error = 'Invalid phone number format';
          }
        }
        break;

      case 'agreeTerms':
        if (authMode === 'signup' && !value) {
          error = 'You must agree to the terms and conditions';
        }
        break;
    }

    setErrors(prev => ({
      ...prev,
      [field]: error
    }));

    return !error;
  };

  // Validate all fields
  const validateForm = () => {
    const fieldsToValidate = authMode === 'login' 
      ? ['email', 'password']
      : ['email', 'password', 'confirmPassword', 'firstName', 'lastName', 'agreeTerms'];
    
    if (authMode === 'signup' && formData.userType === 'vendor') {
      fieldsToValidate.push('phone');
    }

    let isValid = true;
    const newTouched = {};

    fieldsToValidate.forEach(field => {
      newTouched[field] = true;
      if (!validateField(field, formData[field])) {
        isValid = false;
      }
    });

    setTouched(newTouched);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (authMode === 'login') {
        // Mock login response
        const mockUser = {
          id: 1,
          email: formData.email,
          name: 'John Doe',
          role: 'customer',
          avatar: null,
          token: 'mock-jwt-token'
        };
        
        console.log('Login successful:', mockUser);
        localStorage.setItem('user', JSON.stringify(mockUser));
        
        if (onAuthSuccess) {
          onAuthSuccess(mockUser);
        }
      } else {
        // Mock signup response
        const newUser = {
          id: Date.now(),
          email: formData.email,
          name: `${formData.firstName} ${formData.lastName}`,
          role: formData.userType,
          phone: formData.phone,
          avatar: null,
          token: 'mock-jwt-token'
        };
        
        console.log('Signup successful:', newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
        
        if (onAuthSuccess) {
          onAuthSuccess(newUser);
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      setErrors({ 
        submit: authMode === 'login' 
          ? 'Invalid email or password' 
          : 'Registration failed. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle social auth
  const handleSocialAuth = async (provider) => {
    console.log(`${provider} auth clicked`);
    // Implement social authentication logic
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-header">
          <div className="logo">
            <h1>Serve at Ease</h1>
          </div>
          <div className="auth-toggle">
            <button 
              className={`toggle-btn ${authMode === 'login' ? 'active' : ''}`}
              onClick={() => setAuthMode('login')}
            >
              Login
            </button>
            <button 
              className={`toggle-btn ${authMode === 'signup' ? 'active' : ''}`}
              onClick={() => setAuthMode('signup')}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-content">
            <h2>{authMode === 'login' ? 'Welcome Back!' : 'Create Account'}</h2>
            <p className="form-subtitle">
              {authMode === 'login' 
                ? 'Sign in to your account to continue' 
                : 'Join Serve at Ease and connect with local services'}
            </p>



            {/* Signup Fields */}
            {authMode === 'signup' && (
              <>
                <div className="form-row">
                  <div className="input-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      onBlur={() => handleInputBlur('firstName')}
                      className={errors.firstName && touched.firstName ? 'error' : ''}
                      placeholder="Enter your first name"
                    />
                    {errors.firstName && touched.firstName && (
                      <span className="error-message">{errors.firstName}</span>
                    )}
                  </div>
                  
                  <div className="input-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      onBlur={() => handleInputBlur('lastName')}
                      className={errors.lastName && touched.lastName ? 'error' : ''}
                      placeholder="Enter your last name"
                    />
                    {errors.lastName && touched.lastName && (
                      <span className="error-message">{errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="input-group">
                  <label htmlFor="userType">Account Type</label>
                  <select
                    id="userType"
                    value={formData.userType}
                    onChange={(e) => handleInputChange('userType', e.target.value)}
                    className="user-type-select"
                  >
                    <option value="customer">Customer - Book Services</option>
                    <option value="vendor">Vendor - Provide Services</option>
                  </select>
                </div>

                {formData.userType === 'vendor' && (
                  <div className="input-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      onBlur={() => handleInputBlur('phone')}
                      className={errors.phone && touched.phone ? 'error' : ''}
                      placeholder="Enter your phone number"
                    />
                    {errors.phone && touched.phone && (
                      <span className="error-message">{errors.phone}</span>
                    )}
                  </div>
                )}
              </>
            )}

            {/* Email Field */}
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                onBlur={() => handleInputBlur('email')}
                className={errors.email && touched.email ? 'error' : ''}
                placeholder="Enter your email address"
              />
              {errors.email && touched.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            {/* Password Field */}
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  onBlur={() => handleInputBlur('password')}
                  className={errors.password && touched.password ? 'error' : ''}
                  placeholder={authMode === 'login' ? 'Enter your password' : 'Create a strong password'}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {errors.password && touched.password && (
                <span className="error-message">{errors.password}</span>
              )}
         
            </div>

            {/* Confirm Password Field (Signup only) */}
            {authMode === 'signup' && (
              <div className="input-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="password-input">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    onBlur={() => handleInputBlur('confirmPassword')}
                    className={errors.confirmPassword && touched.confirmPassword ? 'error' : ''}
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                {errors.confirmPassword && touched.confirmPassword && (
                  <span className="error-message">{errors.confirmPassword}</span>
                )}
              </div>
            )}

            {/* Login Options */}
            {authMode === 'login' && (
              <div className="login-options">
                <label className="checkbox-group">
                  <input
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <a href="#forgot-password" className="forgot-password">
                  Forgot Password?
                </a>
              </div>
            )}

            {/* Signup Terms */}
            {authMode === 'signup' && (
              <div className="terms-group">
                <label className="checkbox-group terms">
                  <input
                    type="checkbox"
                    checked={formData.agreeTerms}
                    onChange={(e) => handleInputChange('agreeTerms', e.target.checked)}
                  />
                  <span className="checkmark"></span>
                  I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
                </label>
                {errors.agreeTerms && touched.agreeTerms && (
                  <span className="error-message">{errors.agreeTerms}</span>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  {authMode === 'login' ? 'Signing In...' : 'Creating Account...'}
                </>
              ) : (
                authMode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>

            {/* Submit Error */}
            {errors.submit && (
              <div className="submit-error">
                {errors.submit}
              </div>
            )}
          </div>
        </form>

        {/* Footer */}
        <div className="auth-footer">
          {authMode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button 
                type="button" 
                className="link-btn"
                onClick={() => setAuthMode('signup')}
              >
                Sign up for free
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button 
                type="button" 
                className="link-btn"
                onClick={() => setAuthMode('login')}
              >
                Sign in here
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
