import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
    if (user) navigate('/feed');
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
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
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/feed')}>
            <span className="material-symbols-outlined text-3xl" style={{ color: '#006a61' }}>real_estate_agent</span>
            <span className="text-2xl font-bold tracking-tight text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              PropSpace
            </span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-semibold text-gray-500">
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Support</span>
          </div>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────────────── */}
      <main className="flex-1 pt-24 pb-12 flex items-center justify-center relative overflow-hidden">

        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full opacity-20 blur-3xl"
               style={{ background: '#86f2e4' }} />
          <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 rounded-full opacity-15 blur-3xl"
               style={{ background: '#dae2fd' }} />
        </div>

        <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

          {/* ── Left panel (desktop only) ─────────────────────── */}
          <div className="hidden md:flex flex-col flex-1 gap-8">
            <div>
              <p className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: '#006a61' }}>
                SECURE ACCESS
              </p>
              <h1 className="text-5xl font-bold leading-tight text-gray-900 mb-4"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Your premium<br />
                <span style={{ color: '#006a61' }}>property</span> portfolio,<br />
                secured.
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed max-w-sm">
                Experience precision real estate management with bank-grade authentication.
              </p>
            </div>

            {/* Feature list */}
            <div className="flex flex-col gap-4">
              {[
                { icon: 'shield', label: 'End-to-End Encryption', sub: 'Your data remains yours, always.' },
                { icon: 'speed',  label: 'Instant Portfolio Sync', sub: 'Real-time market updates and listings.' },
                { icon: 'verified_user', label: 'Verified Listings', sub: 'Every property vetted by our team.' },
              ].map(({ icon, label, sub }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                       style={{ background: '#86f2e4' }}>
                    <span className="material-symbols-outlined text-xl" style={{ color: '#006a61' }}>{icon}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{label}</p>
                    <p className="text-gray-500 text-xs">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <div className="flex -space-x-2">
                {['#006a61','#0b1c30','#565e74'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                       style={{ background: c }}>
                    {['AV','JD','MK'][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Trusted by <strong className="text-gray-900">10,000+</strong> luxury investors
              </p>
            </div>
          </div>

          {/* ── Auth card ─────────────────────────────────────── */}
          <div className="w-full md:w-[460px] shrink-0">
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8">

              {/* Tabs */}
              <div className="flex border-b border-gray-200 mb-6">
                {['Login', 'Sign Up'].map((tab, i) => {
                  const active = (i === 0) === isLoginTab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setIsLoginTab(i === 0)}
                      className={`flex-1 pb-4 text-sm font-semibold border-b-2 transition-all ${
                        active
                          ? 'border-[#006a61] text-gray-900'
                          : 'border-transparent text-gray-400 hover:text-gray-700'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Error banner */}
              {(validationError || error) && (
                <div className="mb-4 p-3 rounded-xl border flex items-start gap-2 text-sm"
                     style={{ background: '#ffdad6', borderColor: '#ba1a1a22', color: '#93000a' }}>
                  <span className="material-symbols-outlined text-base shrink-0" style={{ color: '#ba1a1a' }}>error</span>
                  <span>{validationError || error}</span>
                </div>
              )}

              <form className="space-y-4" onSubmit={handleSubmit}>

                {/* Sign-up extra fields */}
                {!isLoginTab && (
                  <>
                    <Field id="username" label="Username" type="text" placeholder="johndoe"
                           icon="person" value={formData.username} onChange={handleChange} />
                    <Field id="name" label="Full Name" type="text" placeholder="John Doe"
                           icon="badge" value={formData.name} onChange={handleChange} />
                  </>
                )}

                <Field id="email" label="Email Address" type="email" placeholder="name@company.com"
                       icon="mail" value={formData.email} onChange={handleChange} />

                {/* Password */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-semibold text-gray-700" htmlFor="password">Password</label>
                    {isLoginTab && (
                      <span className="text-xs font-semibold cursor-pointer hover:underline" style={{ color: '#006a61' }}>
                        Forgot Password?
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:border-[#006a61] focus:ring-2 focus:ring-[#006a61]/10 transition-all placeholder:text-gray-300"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}>
                      <span className="material-symbols-outlined text-xl">
                        {showPassword ? 'visibility' : 'visibility_off'}
                      </span>
                    </button>
                  </div>
                </div>

                {!isLoginTab && (
                  <Field id="confirmPassword" label="Confirm Password" type={showPassword ? 'text' : 'password'}
                         placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} />
                )}

                {isLoginTab && (
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input type="checkbox" className="w-4 h-4 rounded accent-[#006a61]" />
                    <span className="text-xs text-gray-500">Remember this device for 30 days</span>
                  </label>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md hover:brightness-110 mt-2"
                  style={{ background: '#006a61' }}
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                      Authenticating...
                    </>
                  ) : isLoginTab ? 'Sign In to PropSpace' : 'Create Account'}
                </button>
              </form>

              {/* Trust badge */}
              <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-gray-300">verified_user</span>
                <p className="text-[10px] font-bold tracking-widest uppercase text-gray-300">
                  Trusted by 10k+ Luxury Investors
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* ── Security footer ──────────────────────────────────── */}
      <footer className="py-3 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex justify-center gap-8">
          {[
            { icon: 'lock', text: '256-bit AES Encryption' },
            { icon: 'gpp_good', text: 'PCI DSS Compliant' },
            { icon: 'fingerprint', text: 'Biometric Ready' },
          ].map(({ icon, text }) => (
            <div key={text} className="hidden md:flex items-center gap-1.5 text-gray-300">
              <span className="material-symbols-outlined text-sm">{icon}</span>
              <span className="text-[10px] font-bold tracking-widest uppercase">{text}</span>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
};

/* ── Reusable input field ─────────────────────────────────────── */
const Field = ({ id, label, type = 'text', placeholder, icon, value, onChange }) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor={id}>{label}</label>
    <div className="relative">
      <input
        id={id}
        type={type}
        className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:border-[#006a61] focus:ring-2 focus:ring-[#006a61]/10 transition-all placeholder:text-gray-300"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
      {icon && (
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-xl text-gray-300">
          {icon}
        </span>
      )}
    </div>
  </div>
);

export default Login;
