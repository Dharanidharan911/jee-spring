import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage      from './pages/LandingPage';
import StudentLogin     from './pages/StudentLogin';
import StudentRegister  from './pages/StudentRegister';
import DashboardPage    from './pages/DashboardPage';
import ExamInterface  from './pages/ExamInterface';
import AdmitCard      from './pages/AdmitCard';
import Results        from './pages/Results';
import ApplicationWizard from './pages/ApplicationWizard';

// ── ProtectedRoute ─────────────────────────────────────────────────────────
function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bgBase">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-10 w-10 text-navy" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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

  if (adminOnly && user?.role !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// ── PublicOnlyRoute ────────────────────────────────────────────────────────
function PublicOnlyRoute({ children }) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return null;
  if (isAuthenticated) {
    return <Navigate to={user?.role === 'ADMIN' ? "/admin" : "/dashboard"} replace />;
  }
  return children;
}

import AdminLayout   from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import ExamSetup     from './pages/admin/ExamSetup';
import CenterSetup   from './pages/admin/CenterSetup';

// ── Routing tree ──────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<PublicOnlyRoute><StudentLogin /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><StudentRegister /></PublicOnlyRoute>} />

      {/* Admin Protected Routes */}
      <Route path="/admin" element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminOverview />} />
        <Route path="exams" element={<ExamSetup />} />
        <Route path="centers" element={<CenterSetup />} />
      </Route>

      {/* Student Protected Routes */}
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/apply/:sessionId" element={<ProtectedRoute><ApplicationWizard /></ProtectedRoute>} />
      <Route path="/exam/:regId" element={<ProtectedRoute><ExamInterface /></ProtectedRoute>} />
      <Route path="/admit-card/:regId" element={<ProtectedRoute><AdmitCard /></ProtectedRoute>} />
      <Route path="/result/:regId" element={<ProtectedRoute><Results /></ProtectedRoute>} />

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
