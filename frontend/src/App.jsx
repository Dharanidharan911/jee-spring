import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage      from './pages/LandingPage';
import StudentLogin     from './pages/StudentLogin';
import StudentRegister  from './pages/StudentRegister';
import DashboardPage    from './pages/DashboardPage';
import ExamInterface  from './pages/ExamInterface';
import AdmitCard      from './pages/AdmitCard';
import Results        from './pages/Results';

// ── ProtectedRoute ─────────────────────────────────────────────────────────
// Shows a spinner while the auth state is hydrating from localStorage,
// then redirects unauthenticated users to /login, passing the attempted
// path as location.state.from so StudentLogin can redirect back on success.
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bgBase">
        <div className="flex flex-col items-center gap-4">
          <svg
            className="animate-spin h-10 w-10 text-navy"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-navy font-heading font-semibold text-lg">Loading…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

// ── PublicOnlyRoute ────────────────────────────────────────────────────────
// Prevents already-logged-in users from visiting /login again.
function PublicOnlyRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null; // Brief flash is acceptable; avoids redirect flicker
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
}

// ── Routing tree ──────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />

      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <StudentLogin />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <StudentRegister />
          </PublicOnlyRoute>
        }
      />

      {/* Protected */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/exam/:regId"
        element={
          <ProtectedRoute>
            <ExamInterface />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admit-card/:regId"
        element={
          <ProtectedRoute>
            <AdmitCard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/result/:regId"
        element={
          <ProtectedRoute>
            <Results />
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
