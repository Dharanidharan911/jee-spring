import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// ── Inline SVG icons ──────────────────────────────────────────────────────────
const EyeOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const EyeClosed = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const IdCardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c2.21 0 4 1.343 4 3H7c0-1.657 1.79-3 4-3z" />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
export default function StudentLogin() {
  const { login, loading: authLoading } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  // Where to send the user after login (supports redirect-on-401 pattern)
  const from = location.state?.from?.pathname ?? '/dashboard';

  // True when arriving from a successful /register submission
  const justRegistered = location.state?.registered === true;

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd]  = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = form;
    if (!email.trim() || !password) {
      setError('Email and password are required.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await login(email.trim().toLowerCase(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const isLoading = submitting || authLoading;

  return (
    <div className="min-h-screen flex bg-bgBase font-body">

      {/* ── Left panel — branding ─────────────────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between w-5/12 bg-navy px-14 py-12 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-saffron/10 -translate-y-1/3 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-white/5 translate-y-1/4 -translate-x-1/4 blur-2xl pointer-events-none" />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-saffron flex items-center justify-center flex-shrink-0">
            <span className="text-white font-heading font-bold text-sm">JEE</span>
          </div>
          <div>
            <p className="text-white font-heading font-bold text-base leading-tight">JEE Main EMS</p>
            <p className="text-blue-300 text-xs">National Testing Agency</p>
          </div>
        </div>

        {/* Main content */}
        <div className="relative">
          <span className="inline-block bg-saffron/20 text-saffron text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-6">
            Candidate Portal
          </span>
          <h2 className="font-heading text-white text-4xl font-bold leading-snug mb-5">
            Your journey to<br />
            <span className="text-saffron">top engineering</span><br />
            colleges starts here.
          </h2>
          <p className="text-blue-200 text-sm leading-relaxed max-w-xs">
            Access your application, download your admit card, and view your results — all in one place.
          </p>

          {/* Quick stats */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { n: '12L+', label: 'Candidates' },
              { n: '500+', label: 'Cities' },
              { n: '23',   label: 'Languages' },
              { n: '99+',  label: 'Top Scorers' },
            ].map((s) => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <p className="font-heading text-saffron text-2xl font-bold">{s.n}</p>
                <p className="text-blue-300 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer line */}
        <p className="relative text-blue-400 text-xs">© 2024 NTA — JEE Main Examination Management System</p>
      </div>

      {/* ── Right panel — login form ──────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center">
              <span className="text-white font-heading font-bold text-xs">JEE</span>
            </div>
            <div>
              <p className="text-navy font-heading font-bold text-sm leading-tight">JEE Main EMS</p>
              <p className="text-gray-400 text-xs">National Testing Agency</p>
            </div>
          </div>

          <h1 className="font-heading text-navy text-3xl font-bold mb-1">Welcome back</h1>
          <p className="text-gray-500 text-sm mb-8">
            Sign in with your Registration ID and password.
          </p>

          {/* Registration success banner */}
          {justRegistered && (
            <div
              id="registration-success-banner"
              role="status"
              className="mb-6 flex items-start gap-3 bg-success/10 border border-success/30 text-success rounded-xl px-4 py-3 text-sm"
            >
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>Account created successfully! Sign in with your Registration ID and password.</p>
            </div>
          )}

          {/* Error banner */}
          {error && (
            <div
              id="login-error-banner"
              role="alert"
              className="mb-6 flex items-start gap-3 bg-danger/10 border border-danger/30 text-danger rounded-xl px-4 py-3 text-sm"
            >
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>{error}</p>
            </div>
          )}

          <form id="student-login-form" onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Registration ID */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <IdCardIcon />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-navy/40 focus:border-navy transition-all duration-150 disabled:bg-gray-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs text-saffron hover:text-orange-600 font-medium transition-colors"
                  onClick={() => setError('')}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <LockIcon />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPwd ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-navy/40 focus:border-navy transition-all duration-150 disabled:bg-gray-50 disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  id="toggle-password-visibility"
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-navy transition-colors"
                >
                  {showPwd ? <EyeClosed /> : <EyeOpen />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              id="login-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-navy hover:bg-blue-900 disabled:bg-navy/50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2 mt-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in…
                </>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Register CTA */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              New User?{' '}
              <Link
                id="create-account-link"
                to="/register"
                className="text-saffron hover:text-orange-600 font-semibold transition-colors"
              >
                Create an Account →
              </Link>
            </p>
          </div>

          {/* Back to home */}
          <p className="text-center text-sm text-gray-400 mt-3">
            <Link id="back-to-home-link" to="/" className="text-navy hover:text-saffron font-medium transition-colors">
              ← Back to Home
            </Link>
          </p>

          {/* Help */}
          <div className="mt-10 bg-bgBase border border-gray-100 rounded-xl px-5 py-4 text-xs text-gray-500 text-center">
            <p className="font-semibold text-gray-700 mb-1">Need help?</p>
            <p>Call NTA Helpdesk: <span className="text-navy font-medium">011-40759000</span></p>
            <p>Email: <span className="text-navy font-medium">jeemain@nta.ac.in</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
