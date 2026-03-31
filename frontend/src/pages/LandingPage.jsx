import { Link } from 'react-router-dom';

// ── Inline SVG icons (no external icon library needed) ────────────────────────
const IconApply = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0120 9.414V19a2 2 0 01-2 2z" />
  </svg>
);

const IconResults = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const IconAdmitCard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
  </svg>
);

const IconInfo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
  </svg>
);

// ── CTA card data ─────────────────────────────────────────────────────────────
const ctaCards = [
  {
    id: 'cta-apply',
    icon: <IconApply />,
    title: 'Apply Now',
    desc: 'Register and submit your application for JEE Main 2024 Session 2.',
    label: 'Start Application',
    to: '/login',
    accent: true,
  },
  {
    id: 'cta-results',
    icon: <IconResults />,
    title: 'View Results',
    desc: 'Check your JEE Main score, rank, and qualifying status.',
    label: 'Check Result',
    to: '/login',
    accent: false,
  },
  {
    id: 'cta-admit',
    icon: <IconAdmitCard />,
    title: 'Admit Card',
    desc: 'Download your hall ticket for the upcoming examination session.',
    label: 'Download Card',
    to: '/login',
    accent: false,
  },
  {
    id: 'cta-info',
    icon: <IconInfo />,
    title: 'Information',
    desc: 'Syllabus, exam pattern, important dates, and eligibility criteria.',
    label: 'Learn More',
    to: '/login',
    accent: false,
  },
];

// ── Announcement ticker data ──────────────────────────────────────────────────
const announcements = [
  'JEE Main 2024 Session 2 Registration is now OPEN',
  'Result for Session 1 has been declared — Check Now',
  'Admit Cards for Session 2 available from 18 April 2024',
  'New: Answer Key challenge window open till 5 April 2024',
];

// ─────────────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-bgBase font-body">

      {/* ── Top bar ──────────────────────────────────────────────────────── */}
      <div className="bg-navy text-white text-xs py-1.5 px-4 flex justify-between items-center">
        <span>National Testing Agency (NTA)</span>
        <span className="hidden sm:block">Helpdesk: 011-40759000 | jeemain@nta.ac.in</span>
      </div>

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          {/* Emblem placeholder */}
          <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
            <span className="text-white font-heading font-bold text-lg">JEE</span>
          </div>
          <div className="flex-1">
            <h1 className="font-heading text-navy text-xl sm:text-2xl font-bold leading-tight">
              JEE Main Examination Management System
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm">
              Joint Entrance Examination (Main) — National Testing Agency
            </p>
          </div>
          <Link
            id="header-login-btn"
            to="/login"
            className="hidden sm:inline-flex items-center gap-2 bg-saffron hover:bg-orange-600 text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 shadow hover:shadow-md"
          >
            Candidate Login
          </Link>
        </div>
      </header>

      {/* ── Announcement ticker ───────────────────────────────────────────── */}
      <div className="bg-saffron/10 border-y border-saffron/20 py-2 overflow-hidden">
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {[...announcements, ...announcements].map((text, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-sm text-navy font-medium">
              <span className="w-2 h-2 rounded-full bg-saffron inline-block flex-shrink-0" />
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-navy overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-saffron/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-white/5 blur-2xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <span className="inline-block bg-saffron/20 text-saffron text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            Session 2 · 2024
          </span>
          <h2 className="font-heading text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Your Gateway to India's
            <br />
            <span className="text-saffron">Premier Engineering Institutes</span>
          </h2>
          <p className="text-blue-200 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Register, prepare, and appear for the JEE Main examination — your first step
            towards IITs, NITs, IIITs, and other premier technical institutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              id="hero-apply-btn"
              to="/login"
              className="bg-saffron hover:bg-orange-500 text-white font-bold text-base px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Apply for Session 2
            </Link>
            <Link
              id="hero-results-btn"
              to="/login"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base px-8 py-3.5 rounded-full transition-all duration-200 backdrop-blur-sm"
            >
              View Session 1 Results
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats strip ──────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: '12L+', label: 'Registered Candidates' },
            { value: '500+', label: 'Exam Centres' },
            { value: '23',   label: 'Languages Offered' },
            { value: '2',    label: 'Sessions per Year' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-navy text-3xl font-bold">{stat.value}</p>
              <p className="text-gray-500 text-sm mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA Cards ────────────────────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14">
        <h2 className="font-heading text-navy text-3xl font-bold text-center mb-2">
          Quick Access
        </h2>
        <p className="text-gray-500 text-center mb-10 text-sm">
          Everything you need, in one place.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ctaCards.map((card) => (
            <Link
              key={card.id}
              id={card.id}
              to={card.to}
              className={`group relative rounded-2xl p-7 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer overflow-hidden ${
                card.accent
                  ? 'bg-navy text-white shadow-navy/30 shadow-lg'
                  : 'bg-white border border-gray-100 text-navy shadow-sm hover:border-navy/20'
              }`}
            >
              {card.accent && (
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-saffron/20 -translate-y-8 translate-x-8 pointer-events-none" />
              )}
              <div className={card.accent ? 'text-saffron' : 'text-navy'}>
                {card.icon}
              </div>
              <div className="flex-1">
                <h3 className={`font-heading text-xl font-bold mb-1.5 ${card.accent ? 'text-white' : 'text-navy'}`}>
                  {card.title}
                </h3>
                <p className={`text-sm leading-relaxed ${card.accent ? 'text-blue-200' : 'text-gray-500'}`}>
                  {card.desc}
                </p>
              </div>
              <span className={`inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all ${
                card.accent ? 'text-saffron' : 'text-saffron'
              }`}>
                {card.label}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </main>

      {/* ── Important Dates section ───────────────────────────────────────── */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="font-heading text-navy text-2xl font-bold mb-6">Important Dates — Session 2</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="text-left px-5 py-3 font-semibold rounded-tl-lg">Event</th>
                  <th className="text-left px-5 py-3 font-semibold rounded-tr-lg">Date</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Application Form Available',   '02 Feb 2024'],
                  ['Last Date to Apply',            '02 Mar 2024'],
                  ['Admit Card Release',            '18 Apr 2024'],
                  ['Examination Dates',             '04 Apr – 15 Apr 2024'],
                  ['Result Declaration',            '25 Apr 2024'],
                ].map(([event, date], i) => (
                  <tr key={event} className={i % 2 === 0 ? 'bg-bgBase' : 'bg-white'}>
                    <td className="px-5 py-3 text-gray-700">{event}</td>
                    <td className="px-5 py-3 text-navy font-semibold">{date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="bg-navy text-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 National Testing Agency. All rights reserved.</p>
          <p>Best viewed in Chrome, Firefox, or Edge at 1366×768 resolution.</p>
        </div>
      </footer>
    </div>
  );
}
