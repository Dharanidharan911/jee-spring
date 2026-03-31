import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

// ─── Inline SVG icons ─────────────────────────────────────────────────────────
const EyeOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);
const EyeClosed = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
);

// ─── Reusable field wrapper ───────────────────────────────────────────────────
function Field({ label, error, children, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}{required && <span className="text-danger ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-danger flex items-center gap-1">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (hasError) =>
  `w-full px-4 py-3 border rounded-xl text-sm text-gray-800 placeholder-gray-400 bg-white
   focus:outline-none focus:ring-2 transition-all duration-150
   disabled:bg-gray-50 disabled:cursor-not-allowed
   ${hasError
     ? 'border-danger/60 focus:ring-danger/30 focus:border-danger'
     : 'border-gray-200 focus:ring-navy/30 focus:border-navy'}`;

// ─── Step config ──────────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: 'Personal',  icon: '👤' },
  { id: 2, label: 'Identity',  icon: '🪪' },
  { id: 3, label: 'Security',  icon: '🔒' },
];

const GENDER_OPTIONS   = ['Male', 'Female', 'Transgender'];
const CATEGORY_OPTIONS = ['General', 'OBC-NCL', 'SC', 'ST', 'EWS', 'PwD'];

// ─── Initial form state ───────────────────────────────────────────────────────
const INIT = {
  fullName: '', email: '', phone: '',
  dob: '', gender: '',
  aadhar: '', category: '',
  password: '', confirmPassword: '',
};

// ─── Validation ───────────────────────────────────────────────────────────────
function validate(form, step) {
  const errs = {};
  if (step >= 1) {
    if (!form.fullName.trim())                        errs.fullName = 'Full name is required.';
    else if (form.fullName.trim().length < 3)         errs.fullName = 'Name must be at least 3 characters.';
    if (!form.email.trim())                           errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.phone.trim())                           errs.phone = 'Phone number is required.';
    else if (!/^\d{10}$/.test(form.phone))            errs.phone = 'Phone must be exactly 10 digits.';
  }
  if (step >= 2) {
    if (!form.dob)                                    errs.dob = 'Date of birth is required.';
    if (!form.gender)                                 errs.gender = 'Please select a gender.';
    if (!form.aadhar.trim())                          errs.aadhar = 'Aadhar number is required.';
    else if (!/^\d{12}$/.test(form.aadhar))           errs.aadhar = 'Aadhar must be exactly 12 digits.';
    if (!form.category)                               errs.category = 'Please select a category.';
  }
  if (step >= 3) {
    if (!form.password)                               errs.password = 'Password is required.';
    else if (form.password.length < 8)                errs.password = 'Password must be at least 8 characters.';
    if (!form.confirmPassword)                        errs.confirmPassword = 'Please confirm your password.';
    else if (form.password !== form.confirmPassword)  errs.confirmPassword = 'Passwords do not match.';
  }
  return errs;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function StudentRegister() {
  const navigate = useNavigate();

  const [step,        setStep]        = useState(1);
  const [form,        setForm]        = useState(INIT);
  const [errors,      setErrors]      = useState({});
  const [showPwd,     setShowPwd]     = useState(false);
  const [showCPwd,    setShowCPwd]    = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [apiError,    setApiError]    = useState('');

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
    setApiError('');
  };

  const handleNext = () => {
    const errs = validate(form, step);
    // Only keep errors relevant to current step fields
    const stepFields = {
      1: ['fullName', 'email', 'phone'],
      2: ['dob', 'gender', 'aadhar', 'category'],
    };
    const stepErrs = Object.fromEntries(
      Object.entries(errs).filter(([k]) => stepFields[step]?.includes(k))
    );
    if (Object.keys(stepErrs).length > 0) { setErrors(stepErrs); return; }
    setErrors({});
    setStep((s) => s + 1);
  };

  const handleBack = () => { setErrors({}); setStep((s) => s - 1); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form, 3);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    setApiError('');
    try {
      // Fix 1: field name matches backend @Column(name="password_hash") → passwordHash
      // Fix 2: String() ensures aadhar is always serialised as a JSON string,
      //        matching Oracle VARCHAR2(12) — never coerced to a number.
      await api.post('/auth/register', {
        fullName:     form.fullName.trim(),
        email:        form.email.trim().toLowerCase(),
        phone:        form.phone.trim(),
        dob:          form.dob,
        gender:       form.gender,
        aadharNumber: String(form.aadhar.trim()),  // VARCHAR2(12)
        category:     form.category,
        password:     form.password,               // RegisterRequest.java field
      });
      // Fix 3: redirect immediately to /login on 201, passing a flag so
      //        the login page can optionally show a confirmation message.
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setApiError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };


  // ── Main form ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex bg-bgBase font-body">

      {/* ── Left branding panel ──────────────────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between w-5/12 bg-navy px-14 py-12 relative overflow-hidden">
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

        {/* Copy */}
        <div className="relative">
          <span className="inline-block bg-saffron/20 text-saffron text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-6">
            New Candidate
          </span>
          <h2 className="font-heading text-white text-4xl font-bold leading-snug mb-5">
            Begin your<br />
            <span className="text-saffron">JEE Main</span><br />
            journey today.
          </h2>
          <p className="text-blue-200 text-sm leading-relaxed max-w-xs">
            Create your account to apply for JEE Main, download admit cards, and track your results.
          </p>

          {/* Step indicators on left panel */}
          <div className="mt-10 space-y-4">
            {STEPS.map((s) => (
              <div key={s.id} className={`flex items-center gap-4 transition-all duration-200 ${step === s.id ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-200 ${
                  step > s.id
                    ? 'bg-success border-success text-white'
                    : step === s.id
                      ? 'bg-saffron border-saffron text-white'
                      : 'border-white/30 text-white/50'
                }`}>
                  {step > s.id
                    ? <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    : s.id}
                </div>
                <span className={`text-sm font-medium ${step === s.id ? 'text-white' : 'text-blue-300'}`}>
                  {s.label} Details
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-blue-400 text-xs">© 2024 NTA — JEE Main Examination Management System</p>
      </div>

      {/* ── Right form panel ─────────────────────────────────────────────── */}
      <div className="flex-1 flex items-start justify-center px-6 py-10 overflow-y-auto">
        <div className="w-full max-w-lg">

          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center">
              <span className="text-white font-heading font-bold text-xs">JEE</span>
            </div>
            <div>
              <p className="text-navy font-heading font-bold text-sm">JEE Main EMS</p>
              <p className="text-gray-400 text-xs">National Testing Agency</p>
            </div>
          </div>

          {/* Header */}
          <h1 className="font-heading text-navy text-3xl font-bold mb-1">Create Account</h1>
          <p className="text-gray-500 text-sm mb-6">
            Step {step} of {STEPS.length} — {STEPS[step - 1].label} Details
          </p>

          {/* Mobile stepper */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 flex-shrink-0 ${
                  step > s.id ? 'bg-success border-success text-white'
                    : step === s.id ? 'bg-navy border-navy text-white'
                      : 'border-gray-300 text-gray-400'}`}>
                  {step > s.id
                    ? <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    : s.id}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 rounded-full ${step > s.id ? 'bg-success' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          {/* API Error banner */}
          {apiError && (
            <div id="register-error-banner" role="alert"
              className="mb-6 flex items-start gap-3 bg-danger/10 border border-danger/30 text-danger rounded-xl px-4 py-3 text-sm">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>{apiError}</p>
            </div>
          )}

          <form id="student-register-form" onSubmit={handleSubmit} noValidate>

            {/* ── STEP 1: Personal ─────────────────────────────────────── */}
            {step === 1 && (
              <div className="space-y-5">
                <Field label="Full Name" error={errors.fullName} required>
                  <input id="fullName" name="fullName" type="text"
                    autoComplete="name" placeholder="As per Aadhar card"
                    value={form.fullName} onChange={handleChange}
                    className={inputCls(!!errors.fullName)} />
                </Field>

                <Field label="Email Address" error={errors.email} required>
                  <input id="email" name="email" type="email"
                    autoComplete="email" placeholder="you@example.com"
                    value={form.email} onChange={handleChange}
                    className={inputCls(!!errors.email)} />
                </Field>

                <Field label="Mobile Number" error={errors.phone} required>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 text-sm pointer-events-none select-none">
                      +91
                    </span>
                    <input id="phone" name="phone" type="tel"
                      autoComplete="tel" placeholder="10-digit mobile number"
                      value={form.phone} onChange={handleChange} maxLength={10}
                      className={`${inputCls(!!errors.phone)} pl-12`} />
                  </div>
                </Field>
              </div>
            )}

            {/* ── STEP 2: Identity ─────────────────────────────────────── */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Date of Birth" error={errors.dob} required>
                    <input id="dob" name="dob" type="date"
                      value={form.dob} onChange={handleChange}
                      max={new Date().toISOString().split('T')[0]}
                      className={inputCls(!!errors.dob)} />
                  </Field>

                  <Field label="Gender" error={errors.gender} required>
                    <select id="gender" name="gender"
                      value={form.gender} onChange={handleChange}
                      className={`${inputCls(!!errors.gender)} appearance-none`}>
                      <option value="">Select gender</option>
                      {GENDER_OPTIONS.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Aadhar Number" error={errors.aadhar} required>
                  <input id="aadhar" name="aadhar" type="text"
                    inputMode="numeric" pattern="\d*"
                    placeholder="12-digit Aadhar number"
                    value={form.aadhar} onChange={handleChange} maxLength={12}
                    className={inputCls(!!errors.aadhar)} />
                  <p className="mt-1 text-xs text-gray-400">Enter exactly 12 digits — no spaces or dashes.</p>
                </Field>

                <Field label="Category" error={errors.category} required>
                  <select id="category" name="category"
                    value={form.category} onChange={handleChange}
                    className={`${inputCls(!!errors.category)} appearance-none`}>
                    <option value="">Select category</option>
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </Field>

                <div className="bg-saffron/8 border border-saffron/20 rounded-xl px-4 py-3 text-xs text-gray-600">
                  <p className="font-semibold text-gray-700 mb-1">⚠️ Important</p>
                  <p>Your name, DOB, and Aadhar must match your official documents. These cannot be changed after submission.</p>
                </div>
              </div>
            )}

            {/* ── STEP 3: Security ─────────────────────────────────────── */}
            {step === 3 && (
              <div className="space-y-5">
                {/* Password strength summary */}
                <div className="bg-bgBase border border-gray-100 rounded-xl px-4 py-4 text-xs text-gray-600 space-y-1">
                  <p className="font-semibold text-gray-700 mb-2">Password requirements:</p>
                  {[
                    { ok: form.password.length >= 8,                      label: 'At least 8 characters' },
                    { ok: /[A-Z]/.test(form.password),                    label: 'At least one uppercase letter' },
                    { ok: /\d/.test(form.password),                       label: 'At least one number' },
                    { ok: form.password === form.confirmPassword && !!form.confirmPassword, label: 'Passwords match' },
                  ].map(({ ok, label }) => (
                    <div key={label} className={`flex items-center gap-2 ${ok ? 'text-success' : 'text-gray-400'}`}>
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {ok
                          ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />}
                      </svg>
                      {label}
                    </div>
                  ))}
                </div>

                <Field label="Password" error={errors.password} required>
                  <div className="relative">
                    <input id="password" name="password"
                      type={showPwd ? 'text' : 'password'}
                      autoComplete="new-password" placeholder="Min. 8 characters"
                      value={form.password} onChange={handleChange}
                      className={`${inputCls(!!errors.password)} pr-12`} />
                    <button type="button" id="toggle-reg-password"
                      aria-label={showPwd ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPwd((v) => !v)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-navy transition-colors">
                      {showPwd ? <EyeClosed /> : <EyeOpen />}
                    </button>
                  </div>
                </Field>

                <Field label="Confirm Password" error={errors.confirmPassword} required>
                  <div className="relative">
                    <input id="confirmPassword" name="confirmPassword"
                      type={showCPwd ? 'text' : 'password'}
                      autoComplete="new-password" placeholder="Re-enter your password"
                      value={form.confirmPassword} onChange={handleChange}
                      className={`${inputCls(!!errors.confirmPassword)} pr-12`} />
                    <button type="button" id="toggle-reg-confirm-password"
                      aria-label={showCPwd ? 'Hide password' : 'Show password'}
                      onClick={() => setShowCPwd((v) => !v)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-navy transition-colors">
                      {showCPwd ? <EyeClosed /> : <EyeOpen />}
                    </button>
                  </div>
                </Field>

                <p className="text-xs text-gray-400 leading-relaxed">
                  By creating an account, you agree to NTA's{' '}
                  <span className="text-navy font-medium">Terms & Conditions</span> and{' '}
                  <span className="text-navy font-medium">Privacy Policy</span>.
                </p>
              </div>
            )}

            {/* ── Navigation buttons ──────────────────────────────────── */}
            <div className="flex gap-3 mt-8">
              {step > 1 && (
                <button type="button" id="register-back-btn" onClick={handleBack}
                  className="flex-1 border-2 border-navy/20 hover:border-navy text-navy font-semibold py-3.5 rounded-xl transition-all duration-200">
                  ← Back
                </button>
              )}

              {step < 3 ? (
                <button type="button" id={`register-next-step-${step}`} onClick={handleNext}
                  className="flex-1 bg-navy hover:bg-blue-900 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg">
                  Continue →
                </button>
              ) : (
                <button type="submit" id="register-submit-btn"
                  disabled={submitting}
                  className="flex-1 flex items-center justify-center gap-2 bg-saffron hover:bg-orange-600 disabled:bg-saffron/50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-saffron focus:ring-offset-2">
                  {submitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Creating Account…
                    </>
                  ) : 'Create Account'}
                </button>
              )}
            </div>
          </form>

          {/* Sign in link */}
          <p className="text-center text-sm text-gray-500 mt-8">
            Already have an account?{' '}
            <Link id="go-to-login-link" to="/login" className="text-navy hover:text-saffron font-semibold transition-colors">
              Sign In
            </Link>
          </p>

          {/* Help */}
          <div className="mt-8 bg-bgBase border border-gray-100 rounded-xl px-5 py-4 text-xs text-gray-500 text-center">
            <p className="font-semibold text-gray-700 mb-1">Need help?</p>
            <p>Call NTA Helpdesk: <span className="text-navy font-medium">011-40759000</span></p>
            <p>Email: <span className="text-navy font-medium">jeemain@nta.ac.in</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
