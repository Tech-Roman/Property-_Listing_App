import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, updateProfile, updatePassword, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Profile details state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    avatar: user?.avatar || ''
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');

  // Password fields state
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [activeTab, setActiveTab] = useState('personal'); // 'personal' or 'security'

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.id]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.id]: e.target.value });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileSuccess('');
    setProfileError('');

    try {
      await updateProfile(profileData.name, profileData.phone, profileData.avatar);
      setProfileSuccess('Profile details updated successfully!');
      setTimeout(() => setProfileSuccess(''), 4000);
    } catch (err) {
      setProfileError(err.message || 'Failed to update profile.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordLoading(true);
    setPasswordSuccess('');
    setPasswordError('');

    if (passwordData.newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      setPasswordLoading(false);
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      setPasswordError('New passwords do not match.');
      setPasswordLoading(false);
      return;
    }

    try {
      await updatePassword(passwordData.oldPassword, passwordData.newPassword);
      setPasswordSuccess('Password changed successfully!');
      setPasswordData({ oldPassword: '', newPassword: '', confirmNewPassword: '' });
      setTimeout(() => setPasswordSuccess(''), 4000);
    } catch (err) {
      setPasswordError(err.message || 'Failed to change password.');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleLogoutClick = () => {
    logout();
    navigate('/feed');
  };

  return (
    <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop py-8 min-h-screen text-left">
      {/* Page header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">Account Settings</h2>
          <p className="text-on-surface-variant font-body-md font-normal">Manage your profile details and security options.</p>
        </div>
        <button
          onClick={handleLogoutClick}
          className="flex items-center gap-2 border border-error text-error px-4 py-2.5 rounded-xl font-label-md hover:bg-error-container/20 transition-colors active:scale-95 shadow-sm"
        >
          <span className="material-symbols-outlined">logout</span>
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left sidebar navigation */}
        <div className="md:col-span-1 flex flex-row md:flex-col gap-2 border-b md:border-b-0 md:border-r border-outline-variant pb-4 md:pb-0 md:pr-4 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveTab('personal')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label-lg whitespace-nowrap text-left transition-all ${
              activeTab === 'personal'
                ? 'bg-secondary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined">person</span>
            <span>Personal Info</span>
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label-lg whitespace-nowrap text-left transition-all ${
              activeTab === 'security'
                ? 'bg-secondary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined">security</span>
            <span>Security Settings</span>
          </button>
        </div>

        {/* Right main panel */}
        <div className="md:col-span-3">
          {activeTab === 'personal' ? (
            // Personal info form
            <div className="bg-white p-6 md:p-8 border border-outline-variant rounded-2xl shadow-sm space-y-6">
              <h3 className="font-headline-md text-primary pb-2 border-b border-outline-variant/50">Personal Information</h3>
              
              {profileSuccess && (
                <div className="p-4 bg-secondary-container/25 text-on-secondary-container border border-secondary/20 rounded-xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">check_circle</span>
                  <span className="font-body-md font-medium">{profileSuccess}</span>
                </div>
              )}

              {profileError && (
                <div className="p-4 bg-error-container text-on-error-container border border-error/20 rounded-xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-error">error</span>
                  <span className="font-body-md font-medium">{profileError}</span>
                </div>
              )}

              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-outline-variant/30">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-outline-variant bg-surface-container-low flex items-center justify-center">
                    {profileData.avatar ? (
                      <img src={profileData.avatar} alt="Avatar Preview" className="w-full h-full object-cover" />
                    ) : (
                      <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">account_circle</span>
                    )}
                  </div>
                  <div className="flex-1 w-full space-y-1">
                    <label className="font-label-lg text-on-surface" htmlFor="avatar">Avatar Image URL</label>
                    <input
                      id="avatar"
                      type="url"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/30 text-sm"
                      placeholder="https://example.com/avatar.jpg"
                      value={profileData.avatar}
                      onChange={handleProfileChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-xs">
                    <label className="font-label-lg text-on-surface" htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                      value={profileData.name}
                      onChange={handleProfileChange}
                      required
                    />
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-lg text-on-surface" htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                      placeholder="+1 (555) 000-0000"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-xs">
                    <label className="font-label-lg text-on-surface-variant/60">Email Address (Read Only)</label>
                    <input
                      type="email"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface-container-low text-on-surface-variant/70 cursor-not-allowed outline-none"
                      value={user?.email || ''}
                      readOnly
                    />
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-lg text-on-surface-variant/60">Username (Read Only)</label>
                    <input
                      type="text"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface-container-low text-on-surface-variant/70 cursor-not-allowed outline-none"
                      value={user?.username || ''}
                      readOnly
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={profileLoading}
                  className="bg-secondary text-on-secondary font-label-lg px-8 py-3.5 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-md mt-4"
                >
                  {profileLoading ? 'Saving Changes...' : 'Save Profile Details'}
                </button>
              </form>
            </div>
          ) : (
            // Security settings form
            <div className="bg-white p-6 md:p-8 border border-outline-variant rounded-2xl shadow-sm space-y-6">
              <h3 className="font-headline-md text-primary pb-2 border-b border-outline-variant/50">Update Password</h3>
              
              {passwordSuccess && (
                <div className="p-4 bg-secondary-container/25 text-on-secondary-container border border-secondary/20 rounded-xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">check_circle</span>
                  <span className="font-body-md font-medium">{passwordSuccess}</span>
                </div>
              )}

              {passwordError && (
                <div className="p-4 bg-error-container text-on-error-container border border-error/20 rounded-xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-error">error</span>
                  <span className="font-body-md font-medium">{passwordError}</span>
                </div>
              )}

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-xs">
                  <label className="font-label-lg text-on-surface" htmlFor="oldPassword">Current Password</label>
                  <input
                    id="oldPassword"
                    type="password"
                    className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                    placeholder="Enter current password"
                    value={passwordData.oldPassword}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-xs">
                    <label className="font-label-lg text-on-surface" htmlFor="newPassword">New Password</label>
                    <input
                      id="newPassword"
                      type="password"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                      placeholder="Minimum 8 characters"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-lg text-on-surface" htmlFor="confirmNewPassword">Confirm New Password</label>
                    <input
                      id="confirmNewPassword"
                      type="password"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                      placeholder="Confirm new password"
                      value={passwordData.confirmNewPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="bg-secondary text-on-secondary font-label-lg px-8 py-3.5 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-md mt-4"
                >
                  {passwordLoading ? 'Updating Password...' : 'Update Password'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
