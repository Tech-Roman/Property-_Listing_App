import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Feed = () => {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Active filter states
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [propertyType, setPropertyType] = useState('All Properties');
  
  // Filter settings inside modal (held temporarily until 'Apply' is clicked)
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [modalCity, setModalCity] = useState('');
  const [modalMinPrice, setModalMinPrice] = useState('1000');
  const [modalMaxPrice, setModalMaxPrice] = useState('10000000');
  const [modalPropertyType, setModalPropertyType] = useState('All Properties');

  // Favorites state (local in-memory toggle)
  const [favorites, setFavorites] = useState({});

  const fetchProperties = async (filters = {}) => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.city) params.city = filters.city;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.propertyType && filters.propertyType !== 'All Properties' && filters.propertyType !== 'All') {
        params.propertyType = filters.propertyType;
      }

      const { data } = await api.get('/properties', { params });
      setProperties(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching properties. Please verify your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch and fetch on search/type quick chips changes
    fetchProperties({ search, propertyType, city, minPrice, maxPrice });
  }, [search, propertyType]);

  const handleApplyFilters = () => {
    setCity(modalCity);
    setMinPrice(modalMinPrice);
    setMaxPrice(modalMaxPrice);
    setPropertyType(modalPropertyType);
    
    fetchProperties({
      search,
      city: modalCity,
      minPrice: modalMinPrice,
      maxPrice: modalMaxPrice,
      propertyType: modalPropertyType
    });
    
    setShowFilterModal(false);
  };

  const handleResetFilters = () => {
    setModalCity('');
    setModalMinPrice('1000');
    setModalMaxPrice('10000000');
    setModalPropertyType('All Properties');
    
    setCity('');
    setMinPrice('');
    setMaxPrice('');
    setPropertyType('All Properties');

    fetchProperties({
      search,
      propertyType: 'All Properties'
    });
    
    setShowFilterModal(false);
  };

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-8 min-h-screen">
      {/* Search & Filter Bar */}
      <section className="mb-lg">
        <div className="flex gap-2 items-center">
          <div className="relative flex-1 group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline group-focus-within:text-secondary transition-colors">search</span>
            <input
              type="text"
              className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all font-body-md shadow-sm"
              placeholder="Search properties by title, description or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilterModal(true)}
            className="flex items-center justify-center bg-white border border-outline-variant rounded-xl p-3 shadow-sm hover:bg-surface-container-low active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-secondary">tune</span>
          </button>
        </div>
      </section>

      {/* Category Quick Filters */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-lg -mx-margin-mobile px-margin-mobile">
        {['All Properties', 'Apartment', 'House', 'Studio'].map((type) => (
          <button
            key={type}
            onClick={() => setPropertyType(type)}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-label-lg transition-all ${
              propertyType === type
                ? 'bg-secondary text-white shadow-md'
                : 'bg-white border border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="my-8 p-4 bg-error-container text-on-error-container rounded-xl flex items-center gap-3 border border-error/20 max-w-lg mx-auto">
          <span className="material-symbols-outlined text-error">error</span>
          <p className="font-body-md text-left">{error}</p>
          <button
            onClick={() => fetchProperties({ search, propertyType })}
            className="ml-auto bg-error text-white px-4 py-2 rounded-lg font-label-md hover:brightness-110 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Property List Feed */}
      {loading ? (
        // Loading Shimmer Skeletons
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm opacity-60">
              <div className="loading-shimmer h-56 w-full"></div>
              <div className="p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="loading-shimmer h-6 w-1/2 rounded"></div>
                  <div className="loading-shimmer h-6 w-1/4 rounded"></div>
                </div>
                <div className="loading-shimmer h-4 w-1/3 rounded"></div>
                <div className="flex gap-4 border-t border-outline-variant pt-3">
                  <div className="loading-shimmer h-4 w-12 rounded"></div>
                  <div className="loading-shimmer h-4 w-12 rounded"></div>
                  <div className="loading-shimmer h-4 w-12 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : properties.length === 0 ? (
        // Empty State Handler
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-primary text-5xl">holiday_village</span>
          </div>
          <h3 className="font-headline-md text-on-surface mb-2">No properties found</h3>
          <p className="text-on-surface-variant font-body-md mb-8 max-w-sm">
            We couldn't find any property matching your active search filters. Try loosening your parameters.
          </p>
          <button
            onClick={handleResetFilters}
            className="bg-secondary text-on-secondary px-8 py-3 rounded-xl font-label-lg shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        // Active Property Cards
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {properties.map((property) => (
            <div
              key={property._id}
              onClick={() => navigate(`/property/${property._id}`)}
              className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-[0px_4px_12px_rgba(15,23,42,0.05)] hover:shadow-[0px_12px_24px_rgba(15,23,42,0.1)] transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={property.title}
                    src={property.images[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'}
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="glass-badge px-3 py-1 rounded-full text-secondary font-label-md uppercase tracking-wider text-[10px]">
                      {property.propertyType}
                    </span>
                  </div>
                  <button
                    onClick={(e) => toggleFavorite(e, property._id)}
                    className="absolute top-3 right-3 glass-badge w-9 h-9 flex items-center justify-center rounded-full active:scale-110 transition-transform"
                  >
                    <span
                      className={`material-symbols-outlined transition-colors ${
                        favorites[property._id] ? 'text-error' : 'text-on-surface-variant'
                      }`}
                      style={{ fontVariationSettings: favorites[property._id] ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      favorite
                    </span>
                  </button>
                </div>
                <div className="p-4 text-left">
                  <div className="flex justify-between items-start mb-1 gap-2">
                    <h2 className="font-headline-sm text-headline-sm text-on-background line-clamp-1 flex-1">{property.title}</h2>
                    <span className="font-price-display text-price-display text-secondary whitespace-nowrap">{formatPrice(property.price)}</span>
                  </div>
                  <div className="flex items-center text-on-surface-variant gap-1 mb-3">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <p className="font-body-sm text-body-sm truncate">{property.location}</p>
                  </div>
                </div>
              </div>
              <div className="p-4 pt-0 text-left">
                <div className="flex items-center gap-4 border-t border-outline-variant pt-3 text-on-surface-variant">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-lg">bed</span>
                    <span className="font-label-md text-xs">{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-lg">bathtub</span>
                    <span className="font-label-md text-xs">{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-lg">square_foot</span>
                    <span className="font-label-md text-xs">{property.area.toLocaleString()} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Filter Modal Overlay */}
      {showFilterModal && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center">
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" onClick={() => setShowFilterModal(false)}></div>
          <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl p-margin-mobile shadow-2xl transition-transform duration-300 max-w-xl mx-auto">
            <div className="w-12 h-1.5 bg-outline-variant rounded-full mx-auto mb-6"></div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-headline-md text-on-background text-left">Filter Search</h3>
              <button className="text-on-surface-variant" onClick={() => setShowFilterModal(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            {/* Filter Fields */}
            <div className="flex flex-col gap-6 mb-8 text-left">
              <div>
                <label className="block font-label-lg text-on-surface-variant mb-2">City / Location</label>
                <input
                  type="text"
                  placeholder="e.g. New York, San Francisco, Palo Alto"
                  className="w-full p-3 bg-surface-container-low border border-outline-variant rounded-xl focus:border-secondary outline-none font-body-md"
                  value={modalCity}
                  onChange={(e) => setModalCity(e.target.value)}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block font-label-lg text-on-surface-variant">Max Price Range</label>
                  <span className="text-secondary font-label-md">{formatPrice(modalMaxPrice)}</span>
                </div>
                <input
                  type="range"
                  className="w-full h-2 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-secondary"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={modalMaxPrice}
                  onChange={(e) => setModalMaxPrice(e.target.value)}
                />
                <div className="flex justify-between mt-1 text-xs text-outline">
                  <span>$50,000</span>
                  <span>$10,000,000+</span>
                </div>
              </div>

              <div>
                <label className="block font-label-lg text-on-surface-variant mb-3">Property Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {['All Properties', 'Apartment', 'House', 'Studio'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setModalPropertyType(type)}
                      className={`py-3 px-1 border rounded-xl text-center font-label-md text-xs transition-colors ${
                        modalPropertyType === type
                          ? 'border-secondary bg-secondary-container/20 text-secondary'
                          : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      {type === 'All Properties' ? 'All' : type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-3 pb-4">
              <button
                onClick={handleResetFilters}
                className="flex-1 py-4 text-on-surface-variant font-label-lg border border-outline-variant rounded-xl hover:bg-surface-container-low transition-colors"
              >
                Reset
              </button>
              <button
                onClick={handleApplyFilters}
                className="flex-[2] py-4 bg-secondary text-white font-label-lg rounded-xl shadow-lg active:scale-95 transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feed;
