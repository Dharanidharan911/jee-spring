import { NavLink, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Overview', path: '/admin', icon: '📊' },
    { label: 'Exams & Sessions', path: '/admin/exams', icon: '📝' },
    { label: 'Test Centers', path: '/admin/centers', icon: '🏢' },
    { label: 'Public Home', path: '/', icon: '🏠' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-body">
      {/* Sidebar */}
      <aside className="w-72 bg-navy text-white flex flex-col shadow-2xl z-20">
        <div className="p-8 pb-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-saffron flex items-center justify-center shadow-lg">
              <span className="font-heading font-black text-xs uppercase text-navy">JEE</span>
            </div>
            <span className="font-heading font-black text-xl tracking-tighter uppercase italic">NTA Admin</span>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) => `
                  flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group
                  ${isActive 
                    ? 'bg-saffron text-navy font-bold shadow-lg shadow-saffron/20 translate-x-2' 
                    : 'hover:bg-white/5 text-gray-400 font-medium'}
                `}
              >
                <span className="text-xl group-hover:scale-125 transition-transform">{item.icon}</span>
                <span className="text-sm uppercase tracking-widest">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-white/10 flex flex-col gap-4">
          <div className="bg-white/5 p-4 rounded-2xl">
            <p className="text-[10px] font-black uppercase tracking-widest text-blue-300/50 mb-1">Active Administrator</p>
            <p className="font-bold text-sm truncate">{user?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full bg-danger/20 hover:bg-danger text-danger hover:text-white border border-danger/30 py-4 rounded-2xl font-heading font-black text-xs uppercase tracking-widest transition-all shadow-sm"
          >
            Terminal Logout
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 shadow-sm z-10">
          <div className="flex items-center gap-4">
             <div className="w-2 h-2 bg-success rounded-full animate-ping"></div>
             <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-400">Main Control Center // Operational</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-navy font-bold text-sm uppercase tracking-tighter">{user?.email}</p>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">NTA Authority // {user?.regId}</p>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-12 bg-bgBase/50">
           {/* Routed Content will appear here */}
           <Outlet />
        </section>
      </main>
    </div>
  );
}
