import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const { user, login, register, error, setError } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isLoginTab, setIsLoginTab] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setError(null);
    setValidationError('');
  }, [isLoginTab, setError]);

  useEffect(() => {
    if (user) {
      navigate('/feed');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const validateForm = () => {
    setValidationError('');
    if (isLoginTab) {
      if (!formData.email || !formData.password) {
        setValidationError('Please enter your email and password.');
        return false;
      }
    } else {
      if (!formData.username || !formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setValidationError('All registration fields are required.');
        return false;
      }
      if (formData.password.length < 8) {
        setValidationError('Password must be at least 8 characters long.');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setValidationError('Passwords do not match.');
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (isLoginTab) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.username, formData.email, formData.password, formData.name);
      }
      navigate('/feed');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-bright text-on-surface font-body-md selection:bg-secondary-container selection:text-on-secondary-container flex flex-col justify-between">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-custom border-b border-outline-variant">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 w-full max-w-max-width mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/feed')}>
            <span className="material-symbols-outlined text-primary text-3xl">real_estate_agent</span>
            <span className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">PropSpace</span>
          </div>
          <div className="hidden md:flex gap-6">
            <span className="font-label-lg text-on-surface-variant cursor-pointer hover:text-primary transition-colors">Privacy</span>
            <span className="font-label-lg text-on-surface-variant cursor-pointer hover:text-primary transition-colors">Support</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 pt-24 pb-12 flex items-center justify-center relative overflow-hidden">
        {/* Decorative Atmosphere Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
          <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-secondary-container/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-primary-fixed/30 rounded-full blur-[100px]"></div>
        </div>

        <div className="w-full max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row items-center gap-xl md:gap-xxl z-10">
          {/* Left Side: Brand Value (Desktop Only) */}
          <div className="hidden md:flex flex-col flex-1 gap-lg text-left">
            <h1 className="font-display-lg text-display-lg text-on-background max-w-md">
              Secure access to your <span className="text-secondary font-bold">premium</span> property portfolio.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-sm">
              Experience the precision of high-end real estate management with secure authentication state.
            </p>
            <div className="flex flex-col gap-md mt-base">
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">shield</span>
                </div>
                <div>
                  <p className="font-label-lg text-on-surface">End-to-End Encryption</p>
                  <p className="font-body-sm text-on-surface-variant">Your data remains yours, always.</p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">speed</span>
                </div>
                <div>
                  <p className="font-label-lg text-on-surface">Instant Portfolio Sync</p>
                  <p className="font-body-sm text-on-surface-variant">Real-time market updates and listings.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Auth Form */}
          <div className="w-full md:w-[480px]">
            <div className="auth-card bg-surface-container-lowest border border-outline-variant p-lg md:p-xl rounded-xl shadow-[0px_4px_12px_rgba(15,23,42,0.05)]">
              {/* Tabs */}
              <div className="flex border-b border-outline-variant mb-lg">
                <button
                  type="button"
                  className={`flex-1 pb-4 text-center font-label-lg transition-all border-b-2 ${
                    isLoginTab
                      ? 'border-secondary text-primary font-bold'
                      : 'border-transparent text-on-surface-variant hover:text-primary'
                  }`}
                  onClick={() => setIsLoginTab(true)}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={`flex-1 pb-4 text-center font-label-lg transition-all border-b-2 ${
                    !isLoginTab
                      ? 'border-secondary text-primary font-bold'
                      : 'border-transparent text-on-surface-variant hover:text-primary'
                  }`}
                  onClick={() => setIsLoginTab(false)}
                >
                  Sign Up
                </button>
              </div>

              {/* Form Content */}
              <form className="space-y-4 text-left" onSubmit={handleSubmit}>
                {/* Visual Feedback for Errors */}
                {(validationError || error) && (
                  <div className="p-4 bg-error-container text-on-error-container rounded-lg font-body-sm flex items-start gap-2 border border-error/20">
                    <span className="material-symbols-outlined text-error">error</span>
                    <span>{validationError || error}</span>
                  </div>
                )}

                {/* Sign up extra fields */}
                {!isLoginTab && (
                  <>
                    <div className="space-y-xs">
                      <label className="font-label-lg text-on-surface" htmlFor="username">Username</label>
                      <div className="relative group">
                        <input
                          id="username"
                          type="text"
                          className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                          placeholder="johndoe"
                          value={formData.username}
                          onChange={handleChange}
                          required
                        />
                        <span className="material-symbols-outlined absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant">person</span>
                      </div>
                    </div>

                    <div className="space-y-xs">
                      <label className="font-label-lg text-on-surface" htmlFor="name">Full Name</label>
                      <div className="relative group">
                        <input
                          id="name"
                          type="text"
                          className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                        <span className="material-symbols-outlined absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant">badge</span>
                      </div>
                    </div>
                  </>
                )}

                <div className="space-y-xs">
                  <label className="font-label-lg text-on-surface" htmlFor="email">Email Address</label>
                  <div className="relative group">
                    <input
                      id="email"
                      type="email"
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <span className="material-symbols-outlined absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant">mail</span>
                  </div>
                </div>

                <div className="space-y-xs">
                  <div className="flex justify-between items-center">
                    <label className="font-label-lg text-on-surface" htmlFor="password">Password</label>
                    {isLoginTab && <span className="font-label-md text-secondary hover:underline cursor-pointer">Forgot Password?</span>}
                  </div>
                  <div className="relative group">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span className="material-symbols-outlined">{showPassword ? 'visibility' : 'visibility_off'}</span>
                    </button>
                  </div>
                </div>

                {!isLoginTab && (
                  <div className="space-y-xs">
                    <label className="font-label-lg text-on-surface" htmlFor="confirmPassword">Confirm Password</label>
                    <div className="relative group">
                      <input
                        id="confirmPassword"
                        type={showPassword ? 'text' : 'password'}
                        className="w-full px-lg py-md rounded-lg border border-outline-variant bg-surface focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/40"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                )}

                {isLoginTab && (
                  <div className="flex items-center gap-sm">
                    <input id="remember" type="checkbox" className="w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer" />
                    <label className="font-body-sm text-on-surface-variant select-none cursor-pointer" htmlFor="remember">Remember this device for 30 days</label>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-secondary text-on-secondary font-label-lg py-md rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 mt-4"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      Authenticating...
                    </>
                  ) : isLoginTab ? (
                    'Sign In to PropSpace'
                  ) : (
                    'Create Account'
                  )}
                </button>
              </form>

              {/* Trusted Badge */}
              <div className="mt-xl pt-lg border-t border-outline-variant/50 flex items-center justify-center gap-md">
                <span className="material-symbols-outlined text-on-surface-variant/40">verified_user</span>
                <p className="font-label-md text-on-surface-variant/60 tracking-wider uppercase">Trusted by 10k+ Luxury Investors</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Security Banner */}
      <footer className="w-full py-base bg-surface-container-low mt-auto">
        <div className="max-w-max-width mx-auto px-margin-mobile flex justify-center gap-xl text-on-surface-variant/40 text-[10px] font-semibold uppercase tracking-widest">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-sm">lock</span>
            <span>256-bit AES Encryption</span>
          </div>
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-sm">gpp_good</span>
            <span>PCI DSS Compliant</span>
          </div>
          <div className="hidden md:flex items-center gap-sm">
            <span className="material-symbols-outlined text-sm">fingerprint</span>
            <span>Biometric Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;
