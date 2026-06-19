import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const MyListings = () => {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const fetchMyProperties = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/properties/my-listings');
      setProperties(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching your property listings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to permanently delete "${title}"?`)) {
      try {
        await api.delete(`/properties/${id}`);
        setProperties(prev => prev.filter(p => p._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete listing.');
      }
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const filteredProperties = properties.filter((property) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Active') return property.status === 'Active';
    if (activeTab === 'Drafts') return property.status === 'Draft';
    if (activeTab === 'Pending') return property.status === 'Pending';
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-secondary/90 text-white';
      case 'Draft':
        return 'bg-on-surface-variant text-white';
      case 'Pending':
        return 'bg-secondary-container text-on-secondary-container';
      default:
        return 'bg-surface-container text-on-surface-variant';
    }
  };

  return (
    <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-8 min-h-screen text-left">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">My Property Portfolio</h2>
          <p className="text-on-surface-variant font-body-md">Manage and monitor your active real estate listings.</p>
        </div>
        <div>
          <button
            onClick={() => navigate('/create-listing')}
            className="flex items-center gap-2 bg-secondary text-on-secondary px-6 py-3 rounded-xl font-label-lg active:scale-95 transition-transform shadow-md hover:shadow-lg"
          >
            <span className="material-symbols-outlined">add</span>
            <span>Add New Listing</span>
          </button>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {['All', 'Active', 'Drafts', 'Pending'].map((tab) => {
          const count = tab === 'All' 
            ? properties.length 
            : tab === 'Drafts' 
              ? properties.filter(p => p.status === 'Draft').length
              : properties.filter(p => p.status === tab).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full font-label-md transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Error state */}
      {error && (
        <div className="my-8 p-4 bg-error-container text-on-error-container rounded-xl flex items-center gap-3 border border-error/20 max-w-lg mx-auto">
          <span className="material-symbols-outlined text-error">error</span>
          <p className="font-body-md">{error}</p>
        </div>
      )}

      {/* Property List Bento Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {[1, 2].map((n) => (
            <div key={n} className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm opacity-60">
              <div className="loading-shimmer h-56 w-full"></div>
              <div className="p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="loading-shimmer h-6 w-1/2 rounded"></div>
                  <div className="loading-shimmer h-6 w-1/4 rounded"></div>
                </div>
                <div className="loading-shimmer h-4 w-1/3 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProperties.length === 0 ? (
        // Empty State
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-primary text-5xl">holiday_village</span>
          </div>
          <h3 className="font-headline-md text-on-surface mb-2">No listings found</h3>
          <p className="text-on-surface-variant font-body-md mb-8 max-w-sm">
            {activeTab === 'All' 
              ? 'Your property portfolio is empty. Create your first listing to reach luxury investors.'
              : `You do not have any property listings categorized under "${activeTab}".`}
          </p>
          <button
            onClick={() => navigate('/create-listing')}
            className="bg-secondary text-on-secondary px-8 py-3 rounded-xl font-label-lg shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            Create First Listing
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {filteredProperties.map((property) => (
            <div
              key={property._id}
              onClick={() => navigate(`/property/${property._id}`)}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={property.title}
                    src={property.images[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'}
                  />
                  <div className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-md text-[10px] tracking-wider uppercase ${getStatusColor(property.status)}`}>
                    {property.status}
                  </div>
                </div>
                
                <div className="p-lg">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="font-headline-sm text-on-surface truncate pr-2 flex-1">{property.title}</h3>
                    <p className="font-price-display text-secondary whitespace-nowrap">{formatPrice(property.price)}</p>
                  </div>
                  
                  <div className="flex items-center gap-1 text-on-surface-variant font-body-sm mb-4">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span className="truncate">{property.location}</span>
                  </div>
                </div>
              </div>

              <div className="p-lg pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
                  <div className="flex gap-3 text-on-surface-variant font-label-md text-xs">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-base">bed</span>{property.beds}</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-base">bathtub</span>{property.baths}</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-base">square_foot</span>{property.area.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => navigate(`/edit-listing/${property._id}`)}
                      className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors rounded-lg"
                      title="Edit"
                    >
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(property._id, property.title)}
                      className="p-2 text-on-surface-variant hover:text-error hover:bg-error-container transition-colors rounded-lg"
                      title="Delete"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mobile Floating FAB */}
      <button
        onClick={() => navigate('/create-listing')}
        className="fixed bottom-24 right-6 md:hidden w-16 h-16 bg-secondary text-on-secondary rounded-2xl shadow-xl flex items-center justify-center z-50 active:scale-90 transition-transform duration-200"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

export default MyListings;
