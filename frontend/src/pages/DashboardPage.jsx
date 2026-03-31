import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-bgBase font-body">
      {/* Navbar */}
      <nav className="bg-navy text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-saffron flex items-center justify-center">
            <span className="font-heading font-bold text-xs">JEE</span>
          </div>
          <span className="font-heading font-bold text-lg">JEE Main EMS</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-blue-200 text-sm hidden sm:block">
            Signed in as <strong className="text-white">{user?.name ?? user?.regId}</strong>
          </span>
          <button
            id="dashboard-logout-btn"
            onClick={logout}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-success/10 mb-6">
          <svg className="w-10 h-10 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="font-heading text-navy text-4xl font-bold mb-3">
          Welcome, {user?.name ?? 'Candidate'}!
        </h1>
        <p className="text-gray-500 text-base mb-2">Registration ID: <span className="font-semibold text-navy">{user?.regId}</span></p>
        <p className="text-gray-500 text-base mb-8">Role: <span className="font-semibold text-navy">{user?.role}</span></p>
        <p className="text-gray-400 text-sm">
          Dashboard features coming in Stage 10. &nbsp;
          <Link to="/" className="text-saffron hover:underline">← Back to Home</Link>
        </p>
      </main>
    </div>
  );
}
