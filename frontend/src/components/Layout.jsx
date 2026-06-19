import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col pb-16 md:pb-0">
      {/* Desktop Header / Mobile Header Top */}
      <header className="fixed top-0 w-full z-50 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 w-full max-w-max-width mx-auto">
          <div onClick={() => navigate('/feed')} className="flex items-center gap-3 active:scale-95 duration-150 cursor-pointer">
            <span className="material-symbols-outlined text-primary text-3xl">real_estate_agent</span>
            <span className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">PropSpace</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/feed"
              className={`font-semibold px-3 py-2 rounded-lg transition-colors ${
                isActive('/feed')
                  ? 'text-secondary bg-secondary-container/10'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Feed
            </Link>
            
            {user && (
              <>
                <Link
                  to="/my-listings"
                  className={`font-semibold px-3 py-2 rounded-lg transition-colors ${
                    isActive('/my-listings')
                      ? 'text-secondary bg-secondary-container/10'
                      : 'text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  My Listings
                </Link>
                <Link
                  to="/create-listing"
                  className={`font-semibold px-3 py-2 rounded-lg transition-colors ${
                    isActive('/create-listing')
                      ? 'text-secondary bg-secondary-container/10'
                      : 'text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  Add Listing
                </Link>
                <Link
                  to="/profile"
                  className={`font-semibold px-3 py-2 rounded-lg transition-colors ${
                    isActive('/profile')
                      ? 'text-secondary bg-secondary-container/10'
                      : 'text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  Profile
                </Link>
              </>
            )}

            {!user && (
              <Link
                to="/login"
                className="bg-secondary text-on-secondary font-label-lg px-5 py-2.5 rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-md"
              >
                Sign In
              </Link>
            )}

            {user && (
              <div className="flex items-center gap-3 pl-4 border-l border-outline-variant">
                <Link to="/profile">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-outline-variant object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-display-lg text-sm border-2 border-outline-variant">
                      {user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'JD'}
                    </div>
                  )}
                </Link>
                <button
                  onClick={() => { logout(); navigate('/feed'); }}
                  className="p-2 text-on-surface-variant hover:text-error hover:bg-error-container/20 rounded-lg transition-colors"
                  title="Logout"
                >
                  <span className="material-symbols-outlined">logout</span>
                </button>
              </div>
            )}
          </nav>

          {/* Mobile Right Action */}
          <div className="md:hidden flex items-center gap-2">
            {user ? (
              <Link to="/profile" className="w-9 h-9 rounded-full overflow-hidden border border-outline-variant flex items-center justify-center">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-primary flex items-center justify-center text-white text-[12px] font-bold">
                    {user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'JD'}
                  </div>
                )}
              </Link>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="text-secondary font-label-lg"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 w-full z-50 md:hidden bg-surface-container-lowest border-t border-outline-variant shadow-[0_-4px_12px_rgba(15,23,42,0.05)]">
        <div className="flex justify-around items-center pt-2 pb-safe px-4 h-16">
          <Link
            to="/feed"
            className={`flex flex-col items-center justify-center px-3 py-1 transition-transform duration-200 active:scale-90 ${
              isActive('/feed')
                ? 'text-secondary bg-secondary-container/20 rounded-xl'
                : 'text-on-surface-variant/70 hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/feed') ? "'FILL' 1" : "'FILL' 0" }}>explore</span>
            <span className="font-label-md text-[10px] mt-0.5">Feed</span>
          </Link>

          {user && (
            <>
              <Link
                to="/my-listings"
                className={`flex flex-col items-center justify-center px-3 py-1 transition-transform duration-200 active:scale-90 ${
                  isActive('/my-listings')
                    ? 'text-secondary bg-secondary-container/20 rounded-xl'
                    : 'text-on-surface-variant/70 hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/my-listings') ? "'FILL' 1" : "'FILL' 0" }}>list_alt</span>
                <span className="font-label-md text-[10px] mt-0.5">My Listings</span>
              </Link>

              <Link
                to="/create-listing"
                className={`flex flex-col items-center justify-center px-3 py-1 transition-transform duration-200 active:scale-90 ${
                  isActive('/create-listing')
                    ? 'text-secondary bg-secondary-container/20 rounded-xl'
                    : 'text-on-surface-variant/70 hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/create-listing') ? "'FILL' 1" : "'FILL' 0" }}>add_box</span>
                <span className="font-label-md text-[10px] mt-0.5">Add Listing</span>
              </Link>

              <Link
                to="/profile"
                className={`flex flex-col items-center justify-center px-3 py-1 transition-transform duration-200 active:scale-90 ${
                  isActive('/profile')
                    ? 'text-secondary bg-secondary-container/20 rounded-xl'
                    : 'text-on-surface-variant/70 hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/profile') ? "'FILL' 1" : "'FILL' 0" }}>person</span>
                <span className="font-label-md text-[10px] mt-0.5">Profile</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
