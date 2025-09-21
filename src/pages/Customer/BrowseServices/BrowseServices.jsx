import React, { useState, useEffect, useMemo } from 'react';
import './BrowseServices.css';

const BrowseServices = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Mock service data - Replace with API call
  const mockServices = [
    {
      id: 1,
      title: 'Professional House Cleaning',
      category: 'cleaning',
      vendor: 'CleanPro Services',
      rating: 4.8,
      reviews: 245,
      price: 75,
      duration: '2-3 hours',
      image: '/api/placeholder/300/200',
      description: 'Deep cleaning service for your entire home including all rooms, kitchen, and bathrooms.',
      availability: 'Available Today',
      verified: true,
      tags: ['Deep Clean', 'Eco-Friendly', 'Insured']
    },
    {
      id: 2,
      title: 'Emergency Plumbing Repair',
      category: 'plumbing',
      vendor: 'QuickFix Plumbers',
      rating: 4.9,
      reviews: 189,
      price: 120,
      duration: '1-2 hours',
      image: '/api/placeholder/300/200',
      description: '24/7 emergency plumbing services for leaks, clogs, and pipe repairs.',
      availability: '24/7 Available',
      verified: true,
      tags: ['Emergency', '24/7', 'Licensed']
    },
    {
      id: 3,
      title: 'Garden Maintenance & Landscaping',
      category: 'gardening',
      vendor: 'GreenThumb Gardening',
      rating: 4.6,
      reviews: 156,
      price: 90,
      duration: '3-4 hours',
      image: '/api/placeholder/300/200',
      description: 'Complete garden maintenance including pruning, weeding, and lawn care.',
      availability: 'Next Day',
      verified: true,
      tags: ['Organic', 'Design', 'Maintenance']
    },
    {
      id: 4,
      title: 'AC Installation & Repair',
      category: 'electrical',
      vendor: 'CoolAir Technicians',
      rating: 4.7,
      reviews: 203,
      price: 150,
      duration: '2-5 hours',
      image: '/api/placeholder/300/200',
      description: 'Professional AC installation, repair, and maintenance services.',
      availability: 'Same Day',
      verified: true,
      tags: ['Installation', 'Repair', 'Warranty']
    },
    {
      id: 5,
      title: 'Interior Painting Service',
      category: 'painting',
      vendor: 'ColorCraft Painters',
      rating: 4.5,
      reviews: 127,
      price: 200,
      duration: '1-2 days',
      image: '/api/placeholder/300/200',
      description: 'Professional interior painting with premium paints and expert craftsmanship.',
      availability: 'Within 3 Days',
      verified: false,
      tags: ['Premium Paint', 'Interior', 'Color Consultation']
    },
    {
      id: 6,
      title: 'Appliance Repair Service',
      category: 'repair',
      vendor: 'FixItFast Repairs',
      rating: 4.4,
      reviews: 98,
      price: 85,
      duration: '1-2 hours',
      image: '/api/placeholder/300/200',
      description: 'Expert repair services for all home appliances including washing machines, refrigerators.',
      availability: 'Next Day',
      verified: true,
      tags: ['All Brands', 'Parts Warranty', 'Fast Service']
    },
    {
      id: 7,
      title: 'Carpet Deep Cleaning',
      category: 'cleaning',
      vendor: 'FreshCarpet Cleaners',
      rating: 4.6,
      reviews: 174,
      price: 95,
      duration: '2-3 hours',
      image: '/api/placeholder/300/200',
      description: 'Professional carpet and upholstery deep cleaning using steam cleaning method.',
      availability: 'Available Today',
      verified: true,
      tags: ['Steam Clean', 'Pet-Safe', 'Odor Removal']
    },
    {
      id: 8,
      title: 'Pest Control Treatment',
      category: 'pest-control',
      vendor: 'SafeGuard Pest Control',
      rating: 4.8,
      reviews: 312,
      price: 110,
      duration: '1-2 hours',
      image: '/api/placeholder/300/200',
      description: 'Safe and effective pest control treatment for all types of household pests.',
      availability: 'Same Day',
      verified: true,
      tags: ['Safe', 'Effective', 'Follow-up Included']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services', count: mockServices.length },
    { id: 'cleaning', name: 'Cleaning', count: mockServices.filter(s => s.category === 'cleaning').length },
    { id: 'plumbing', name: 'Plumbing', count: mockServices.filter(s => s.category === 'plumbing').length },
    { id: 'electrical', name: 'Electrical', count: mockServices.filter(s => s.category === 'electrical').length },
    { id: 'gardening', name: 'Gardening', count: mockServices.filter(s => s.category === 'gardening').length },
    { id: 'painting', name: 'Painting', count: mockServices.filter(s => s.category === 'painting').length },
    { id: 'repair', name: 'Repair', count: mockServices.filter(s => s.category === 'repair').length },
    { id: 'pest-control', name: 'Pest Control', count: mockServices.filter(s => s.category === 'pest-control').length }
  ];

  // Simulate API call
  useEffect(() => {
    const loadServices = async () => {
      setIsLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setServices(mockServices);
      setIsLoading(false);
    };
    loadServices();
  }, []);

  // Filter and sort services
  const processedServices = useMemo(() => {
    let filtered = services;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(service =>
        service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(service => service.category === selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(service => 
      service.price >= priceRange[0] && service.price <= priceRange[1]
    );

    // Sort services
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      default: // popularity
        filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [services, searchTerm, selectedCategory, sortBy, priceRange]);

  const handleBookService = (serviceId) => {
    console.log(`Booking service with ID: ${serviceId}`);
    // Navigate to booking page
    
  };

  const handleVendorClick = (vendorName) => {
    console.log(`Viewing vendor: ${vendorName}`);
    // Navigate to vendor profile
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="star-rating">
        {[...Array(5)].map((_, index) => (
          <span
            key={index}
            className={`star ${index < fullStars ? 'filled' : index === fullStars && hasHalfStar ? 'half' : ''}`}
          >
            ⭐
          </span>
        ))}
      </div>
    );
  };

  const ServiceCard = ({ service }) => (
    <div className="service-card">
      <div className="service-image">
        <img src={service.image} alt={service.title} />
        {service.verified && <div className="verified-badge">✓ Verified</div>}
        <div className="availability-badge">{service.availability}</div>
      </div>
      
      <div className="service-content">
        <div className="service-header">
          <h3>{service.title}</h3>
          <div className="service-rating">
            {renderStars(service.rating)}
            <span className="rating-text">
              {service.rating} ({service.reviews} reviews)
            </span>
          </div>
        </div>
        
        <p className="vendor-name" onClick={() => handleVendorClick(service.vendor)}>
          by {service.vendor}
        </p>
        
        <p className="service-description">{service.description}</p>
        
        <div className="service-tags">
          {service.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="service-tag">{tag}</span>
          ))}
        </div>
        
        <div className="service-footer">
          <div className="service-details">
            <span className="service-duration">⏱️ {service.duration}</span>
            <span className="service-price">${service.price}</span>
          </div>
          
          <button 
            className="book-btn"
            onClick={() => handleBookService(service.id)}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="browse-services loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="browse-services">
      {/* Header Section */}
      <div className="browse-header">
        <h1>Browse Services</h1>
        <p>Find the perfect service provider for your needs</p>
      </div>

      {/* Search and Filters */}
      <div className="search-filters-section">
        <div className="search-bar">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search for services, vendors, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">🔍</button>
          </div>
        </div>

        <div className="filters-bar">
          <div className="filter-group">
            <label>Category:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="popularity">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>

          <div className="filter-group price-filter">
            <label>Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
            <input
              type="range"
              min="0"
              max="500"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="price-slider"
            />
          </div>

          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              ⚏ Grid
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              ☰ List
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="results-section">
        <div className="results-header">
          <p className="results-count">
            {processedServices.length} service{processedServices.length !== 1 ? 's' : ''} found
            {searchTerm && ` for "${searchTerm}"`}
          </p>
        </div>

        {processedServices.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No services found</h3>
            <p>Try adjusting your search criteria or browse all categories</p>
            <button 
              className="clear-filters-btn"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setPriceRange([0, 500]);
              }}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className={`services-grid ${viewMode}`}>
            {processedServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>

      {/* Load More Button */}
      {processedServices.length > 0 && (
        <div className="load-more-section">
          <button className="load-more-btn">
            Load More Services
          </button>
        </div>
      )}
    </div>
  );
};

export default BrowseServices;
