import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const EditListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    propertyType: 'Apartment',
    beds: '',
    baths: '',
    area: '',
    status: 'Active',
    description: '',
    mainImageUrl: '',
    additionalImageUrls: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await api.get(`/properties/${id}`);
        
        // Verify author ownership
        const propertyUserId = data.user?._id || data.user;
        if (user && propertyUserId !== user._id) {
          alert('Unauthorized: You do not own this listing!');
          navigate('/my-listings');
          return;
        }

        setFormData({
          title: data.title,
          location: data.location,
          price: data.price,
          propertyType: data.propertyType,
          beds: data.beds,
          baths: data.baths,
          area: data.area,
          status: data.status,
          description: data.description,
          mainImageUrl: data.images[0] || '',
          additionalImageUrls: data.images.slice(1).join('\n')
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching listing details.');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchProperty();
    }
  }, [id, user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const images = [];
    if (formData.mainImageUrl.trim()) {
      images.push(formData.mainImageUrl.trim());
    } else {
      images.push('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80');
    }

    if (formData.additionalImageUrls.trim()) {
      const urls = formData.additionalImageUrls
        .split('\n')
        .map((url) => url.trim())
        .filter((url) => url.length > 0);
      images.push(...urls);
    }

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        location: formData.location,
        propertyType: formData.propertyType,
        beds: Number(formData.beds),
        baths: Number(formData.baths),
        area: Number(formData.area),
        status: formData.status,
        images
      };

      await api.put(`/properties/${id}`, payload);
      alert('Listing updated successfully!');
      navigate('/my-listings');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update listing. Please verify input formats.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl text-secondary animate-spin">progress_activity</span>
          <p className="font-label-lg text-on-surface-variant">Loading listing details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-margin-mobile py-8 min-h-screen text-left">
      {/* Back to Portfolio */}
      <button
        onClick={() => navigate('/my-listings')}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-semibold mb-6"
      >
        <span className="material-symbols-outlined">arrow_back</span>
        <span>Back to Portfolio</span>
      </button>

      {/* Page Title */}
      <div className="mb-8">
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">Edit Listing</h2>
        <p className="text-on-surface-variant font-body-md">Modify the specs and information of your property.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-error-container text-on-error-container border border-error/20 rounded-xl flex items-center gap-3">
          <span className="material-symbols-outlined text-error">error</span>
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 md:p-8 border border-outline-variant rounded-2xl shadow-sm">
        <div className="space-y-xs">
          <label className="font-label-lg text-on-surface" htmlFor="title">Property Title</label>
          <input
            id="title"
            type="text"
            className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
            placeholder="e.g. Skyline Luxury Penthouse"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-xs">
            <label className="font-label-lg text-on-surface" htmlFor="propertyType">Property Type</label>
            <select
              id="propertyType"
              className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all cursor-pointer"
              value={formData.propertyType}
              onChange={handleChange}
            >
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Studio">Studio</option>
            </select>
          </div>

          <div className="space-y-xs">
            <label className="font-label-lg text-on-surface" htmlFor="status">Listing Status</label>
            <select
              id="status"
              className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all cursor-pointer"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active (Public)</option>
              <option value="Draft">Draft (Hidden)</option>
              <option value="Pending">Pending (Hidden)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-xs">
            <label className="font-label-lg text-on-surface" htmlFor="price">Price (USD)</label>
            <input
              id="price"
              type="number"
              min="0"
              className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
              placeholder="e.g. 2500000"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-xs">
            <label className="font-label-lg text-on-surface" htmlFor="location">Location (City, State)</label>
            <input
              id="location"
              type="text"
              className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
              placeholder="e.g. New York, NY"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-xs">
            <label className="font-label-lg text-on-surface" htmlFor="beds">Beds</label>
            <input
              id="beds"
              type="number"
              min="0"
              className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
              placeholder="2"
              value={formData.beds}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-xs">
            <label className="font-label-lg text-on-surface" htmlFor="baths">Baths</label>
            <input
              id="baths"
              type="number"
              min="0"
              step="0.5"
              className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
              placeholder="2"
              value={formData.baths}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-xs">
            <label className="font-label-lg text-on-surface" htmlFor="area">Area (sqft)</label>
            <input
              id="area"
              type="number"
              min="0"
              className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
              placeholder="1500"
              value={formData.area}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="space-y-xs">
          <label className="font-label-lg text-on-surface" htmlFor="mainImageUrl">Main Image URL</label>
          <input
            id="mainImageUrl"
            type="url"
            className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
            placeholder="https://example.com/image1.jpg"
            value={formData.mainImageUrl}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-xs">
          <label className="font-label-lg text-on-surface" htmlFor="additionalImageUrls">Additional Image URLs (one per line)</label>
          <textarea
            id="additionalImageUrls"
            rows="3"
            className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40 resize-none"
            placeholder="https://example.com/image2.jpg&#10;https://example.com/image3.jpg"
            value={formData.additionalImageUrls}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="space-y-xs">
          <label className="font-label-lg text-on-surface" htmlFor="description">Property Description</label>
          <textarea
            id="description"
            rows="5"
            className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40 resize-y"
            placeholder="Provide a compelling description highlighting special features..."
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-secondary text-on-secondary font-label-lg py-4 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
        >
          {saving ? (
            <>
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
              Saving Changes...
            </>
          ) : (
            'Save Changes'
          )}
        </button>
      </form>
    </div>
  );
};

export default EditListing;
