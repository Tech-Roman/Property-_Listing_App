import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [showContactSuccess, setShowContactSuccess] = useState(false);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/properties/${id}`);
        setProperty(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching property details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to permanently delete this listing?')) {
      try {
        await api.delete(`/properties/${id}`);
        alert('Listing deleted successfully!');
        navigate('/my-listings');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete listing.');
      }
    }
  };

  const handleBookViewing = () => {
    setShowBookingSuccess(true);
    setTimeout(() => setShowBookingSuccess(false), 4000);
  };

  const handleContactAgent = () => {
    setShowContactSuccess(true);
    setTimeout(() => setShowContactSuccess(false), 4000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl text-secondary animate-spin">progress_activity</span>
          <p className="font-label-lg text-on-surface-variant">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <div className="w-16 h-16 bg-error-container text-error rounded-full flex items-center justify-center mb-4">
          <span className="material-symbols-outlined text-3xl">error</span>
        </div>
        <h3 className="font-headline-md text-on-surface mb-2">{error || 'Property not found'}</h3>
        <button
          onClick={() => navigate('/feed')}
          className="bg-secondary text-white px-6 py-2.5 rounded-lg font-label-lg shadow-md hover:brightness-110 transition-all mt-4"
        >
          Back to Feed
        </button>
      </div>
    );
  }

  // Handle checking whether property.user is an object (populated) or an ID (unpopulated)
  const propertyUserId = property.user?._id || property.user;
  const isAuthor = user && propertyUserId && (propertyUserId === user._id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Provide fallback images matching the Bento grid layout
  const secondaryImage1 = property.images[1] || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF_oBWe1_qU0F6JRBC6Pce8t0wZ5dhBk2vlNTtQ4kTRtZeB3Rb5zx5BcfA1KyH4syYlLVuFrKiXOi55LnyZf5WfBqL6ffDEI8ZKi95tkk5GlN0RunGbl43xfbARYfeMeNIKy_Md-lBQcA68cA21yq-tSDzwA86An5HUxCG6feZwii_tSxWUvtCf0_poRby3Ivv-XGUWpSuWzpRQ4zy2Dxhs1y3MbYkvwIWECjrnEPihpOGbz9bKx_RLK1E4LvqeS6Vv077ZpjLrEAx';
  const secondaryImage2 = property.images[2] || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFjIr4N80PzbgQWVloLXfpM0os10pqVRKz6g-ax-vLTPUR4DdNDEWZrZqzROvZze5MQKTlG1BOEVTBVpplMBQ68rqPKfXTGEW7MMupESDc30Fl1MFndrUohSmxTzH7jyPcGqwFUnGT2TqNq2FuwSjJw9cB8sALBLQsl38KipoBh6jOx5RYSWb1pzl7U4fvwcfVAvzWquMQm5D1-YNJDXO4arqls0Eqi2e_qukm-XGRFp6tZ4qriVPgTskLbm5lIq5oI9EGGwPuEog5';
  const secondaryImage3 = property.images[3] || 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9Eorf33OToqJ1CZAo3moGkgl6UxAPlGYZM3Uc-onyiEIp7F95pQuy6dEJO97TfttabPNk40tl1YmP2Dy0gjiw8ZCO5LkTnNvJUA_fOAPdgh9Iocjn5IFHDWX2o4FrrW2yMAEMr-dUo9fCaVHjEvgg_6TsYpscdrJzMrECLKWtvaQ5J71yhN6Yd1-EmVZD_Ngn18TX8lXOFZI99fjwf3PltRvuhmclOUHo28GSAt8c--TLMqhI8qzUFOMcee5ASWuFcnxJBJUIICKC';

  return (
    <div className="max-w-max-width mx-auto pb-24 md:pb-12 text-left">
      {/* Back button header for mobile/desktop details */}
      <div className="px-margin-mobile md:px-margin-desktop py-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-semibold"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          <span>Back</span>
        </button>

        {isAuthor && (
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/edit-listing/${property._id}`)}
              className="flex items-center gap-2 border border-secondary text-secondary px-4 py-2 rounded-lg font-label-md hover:bg-secondary/5 transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined text-sm">edit</span>
              <span>Edit Listing</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 border border-error text-error px-4 py-2 rounded-lg font-label-md hover:bg-error/5 transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined text-sm">delete</span>
              <span>Delete Listing</span>
            </button>
          </div>
        )}
      </div>

      {/* Hero Gallery Section (Bento Inspired) */}
      <section className="px-margin-mobile md:px-margin-desktop mt-2">
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-3 h-[300px] md:h-[520px] rounded-2xl overflow-hidden shadow-md">
          {/* Large Main Image */}
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden">
            <div
              className="bg-cover bg-center w-full h-full transform group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: `url('${property.images[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'}')` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="text-white font-label-lg">View Main Gallery</span>
            </div>
          </div>
          {/* Secondary Top */}
          <div className="hidden md:block md:col-span-1 relative group overflow-hidden">
            <div
              className="bg-cover bg-center w-full h-full transform group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: `url('${secondaryImage1}')` }}
            ></div>
          </div>
          {/* Secondary Bottom */}
          <div className="hidden md:block md:col-span-1 relative group overflow-hidden">
            <div
              className="bg-cover bg-center w-full h-full transform group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: `url('${secondaryImage2}')` }}
            ></div>
          </div>
          {/* Tertiary (Last) */}
          <div className="hidden md:block md:col-span-1 md:row-span-2 relative group overflow-hidden">
            <div
              className="bg-cover bg-center w-full h-full transform group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: `url('${secondaryImage3}')` }}
            ></div>
            <button className="absolute bottom-6 right-6 glass-panel px-4 py-2 rounded-lg border border-white/20 shadow-lg font-label-lg text-primary flex items-center gap-2 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">grid_view</span>
              <span>Show All Photos</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="px-margin-mobile md:px-margin-desktop mt-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Info */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-secondary-container/20 text-secondary font-label-md rounded-full text-xs">
                {property.status === 'Active' ? 'Available' : property.status}
              </span>
              <span className="px-3 py-1 bg-surface-container text-on-surface-variant font-label-md rounded-full flex items-center gap-1 text-xs">
                <span className="material-symbols-outlined text-[14px]">apartment</span> {property.propertyType}
              </span>
            </div>
            
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary leading-tight">
                  {property.title}
                </h2>
                <p className="flex items-center text-on-surface-variant font-body-md">
                  <span className="material-symbols-outlined text-[20px] mr-1">location_on</span>
                  {property.location}
                </p>
              </div>
              <div className="text-right">
                <p className="font-price-display text-price-display text-secondary">{formatPrice(property.price)}</p>
                <p className="text-on-surface-variant text-label-md mt-1 text-xs">Estimated Tax: {formatPrice(property.price * 0.003)}/yr</p>
              </div>
            </div>
          </div>

          {/* Quick Specs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">bed</span>
              </div>
              <div>
                <p className="text-label-md text-on-surface-variant uppercase tracking-wider text-[10px]">Bedrooms</p>
                <p className="font-headline-sm text-primary">{property.beds}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">bathtub</span>
              </div>
              <div>
                <p className="text-label-md text-on-surface-variant uppercase tracking-wider text-[10px]">Bathrooms</p>
                <p className="font-headline-sm text-primary">{property.baths}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">square_foot</span>
              </div>
              <div>
                <p className="text-label-md text-on-surface-variant uppercase tracking-wider text-[10px]">Area</p>
                <p className="font-headline-sm text-primary">{property.area.toLocaleString()} sqft</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">floor</span>
              </div>
              <div>
                <p className="text-label-md text-on-surface-variant uppercase tracking-wider text-[10px]">Type</p>
                <p className="font-headline-sm text-primary text-sm">{property.propertyType}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="font-headline-md text-primary">About this Property</h3>
            <div className="text-on-surface-variant font-body-md space-y-4 leading-relaxed whitespace-pre-wrap">
              {property.description}
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-6">
            <h3 className="font-headline-md text-primary">Amenities &amp; Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl hover:border-secondary transition-colors group">
                <span className="material-symbols-outlined text-secondary">pool</span>
                <span className="font-body-md text-on-surface-variant">Infinity Swimming Pool</span>
              </div>
              <div className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl hover:border-secondary transition-colors">
                <span className="material-symbols-outlined text-secondary">fitness_center</span>
                <span className="font-body-md text-on-surface-variant">Private Gym &amp; Spa</span>
              </div>
              <div className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl hover:border-secondary transition-colors">
                <span className="material-symbols-outlined text-secondary">local_parking</span>
                <span className="font-body-md text-on-surface-variant">Valet Parking Service</span>
              </div>
              <div className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl hover:border-secondary transition-colors">
                <span className="material-symbols-outlined text-secondary">security</span>
                <span className="font-body-md text-on-surface-variant">24/7 Concierge &amp; Security</span>
              </div>
            </div>
          </div>

          {/* Location Map */}
          <div className="space-y-4">
            <h3 className="font-headline-md text-primary">The Location</h3>
            <div className="relative w-full h-[240px] rounded-2xl overflow-hidden border border-outline-variant shadow-sm">
              <img
                className="w-full h-full object-cover"
                alt="Map visualization"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwZ3_7cXMbjd7etzo_qvnuEjggsiricjiGU3OBfrGOKA_CFKjrKrV4TeQwzZVBv4SsuoCLceydlJ72196O7RKZ2nGKPrE0qNLL3zFvMOTCrjikNZ3JgvnvaVlznawk0eeq3WN9n0V5Pu9425SXNnWTq5erurRMiJ5yy_1J-EqxKEg8xcK3CYhLKuhfBWWnPvsFv5JZPDCPQ3f3rN4Bvw2SThEIRGksO1rP_I0j98bOGOUgUNa0ff8UdRN9grpdL0oP8S30QpfVTsZk"
              />
              <div className="absolute bottom-4 left-4 glass-panel px-4 py-2 rounded-lg shadow-md flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">explore</span>
                <span className="text-label-md font-semibold text-xs">Coastal Heights District</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar Actions */}
        <div className="space-y-6">
          <div className="sticky top-24 space-y-6">
            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant shadow-[0px_8px_24px_rgba(15,23,42,0.08)]">
              
              {/* Success notifications */}
              {showBookingSuccess && (
                <div className="mb-4 p-4 bg-secondary-container/20 text-on-secondary-container border border-secondary/20 rounded-lg text-xs flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">check_circle</span>
                  <span>Viewing booked successfully! The agent will email confirmation shortly.</span>
                </div>
              )}
              {showContactSuccess && (
                <div className="mb-4 p-4 bg-secondary-container/20 text-on-secondary-container border border-secondary/20 rounded-lg text-xs flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">chat</span>
                  <span>Message sent! The agent will text/call you directly.</span>
                </div>
              )}

              <div className="space-y-4">
                <button
                  onClick={handleBookViewing}
                  className="w-full h-14 bg-secondary text-on-secondary font-label-lg rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined">event_available</span>
                  <span>Book Viewing</span>
                </button>
                <button
                  onClick={handleContactAgent}
                  className="w-full h-14 border-2 border-primary text-primary font-label-lg rounded-xl flex items-center justify-center gap-2 hover:bg-surface-container-high active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined">chat</span>
                  <span>Contact Agent</span>
                </button>
              </div>

              {/* Agent details */}
              <div className="mt-8 pt-8 border-t border-outline-variant flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center overflow-hidden border border-outline-variant">
                  {property.user?.avatar ? (
                    <img src={property.user.avatar} alt={property.user.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-primary flex items-center justify-center text-white text-lg font-bold">
                      {property.user?.name ? property.user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'JD'}
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-label-md text-on-surface-variant text-[10px] uppercase tracking-wider">Listing Agent</p>
                  <p className="font-headline-sm text-primary text-sm font-semibold">{property.user?.name || 'Elena Rodriguez'}</p>
                  <p className="text-label-md text-secondary font-semibold text-xs">{property.user?.email || 'elite.estates@propspace.com'}</p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <p className="text-label-md text-on-surface-variant flex items-center gap-2 text-xs">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  <span>Verified Property &amp; Owner</span>
                </p>
                <p className="text-label-md text-on-surface-variant flex items-center gap-2 text-xs">
                  <span className="material-symbols-outlined text-[18px]">history</span>
                  <span>Listed: {new Date(property.createdAt).toLocaleDateString()}</span>
                </p>
              </div>
            </div>

            {/* Market Insights */}
            <div className="bg-surface-container/30 p-6 rounded-2xl border border-outline-variant/50">
              <h4 className="font-label-lg text-primary mb-4 font-semibold text-xs uppercase tracking-wider">Market Insights</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant">Price / sqft</span>
                  <span className="font-bold text-primary">${Math.round(property.price / property.area)}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant">Neighborhood Trend</span>
                  <span className="font-bold text-secondary-fixed-dim bg-secondary/85 text-white px-2 py-0.5 rounded flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">trending_up</span> +4.2%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PropertyDetails;
