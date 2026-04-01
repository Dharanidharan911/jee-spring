import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/registrations/my')
      .then(res => {
        setRegistrations(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch registrations', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-bgBase font-body">
      {/* Navbar */}
      <nav className="bg-navy text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-saffron flex items-center justify-center shadow-lg">
            <span className="font-heading font-bold text-xs uppercase">JEE</span>
          </div>
          <span className="font-heading font-black text-xl tracking-tighter uppercase underline decoration-saffron decoration-4 underline-offset-4">JEE Main 2025</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-blue-200 text-[10px] font-black uppercase tracking-widest leading-none mb-1">Authenticated Candidate</p>
            <p className="text-white font-bold text-sm tracking-tight">{user?.name ?? 'Candidate'}</p>
          </div>
          <button
            onClick={logout}
            className="bg-white/10 hover:bg-danger border border-white/20 text-white text-xs font-black uppercase tracking-widest px-6 py-2 rounded-xl transition-all shadow-sm"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <header className="mb-12 border-b-2 border-gray-100 pb-8 flex items-end justify-between">
           <div>
              <h1 className="font-heading text-4xl font-black text-navy mb-1 tracking-tighter uppercase">Candidate Portal</h1>
              <p className="text-gray-500 font-medium">Manage your applications, downloads, and examination results.</p>
           </div>
           <div className="bg-success/5 border border-success/20 px-6 py-3 rounded-2xl flex items-center gap-3">
              <span className="w-3 h-3 bg-success rounded-full animate-pulse"></span>
              <span className="text-success font-black text-xs uppercase tracking-widest">Systems Operational</span>
           </div>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
             {[1,2].map(i => <div key={i} className="bg-white h-64 rounded-3xl border-2 border-gray-100"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {registrations.map(reg => (
              <div key={reg.regId} className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col group hover:border-navy/20 transition-all duration-300">
                <div className="p-8 pb-4 flex items-start justify-between">
                   <div>
                      <span className="bg-navy/5 text-navy text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest mb-3 inline-block">Registered Session</span>
                      <h2 className="font-heading text-3xl font-black text-navy tracking-tighter uppercase mb-1">{reg.session.sessionName}</h2>
                      <p className="text-gray-400 font-bold text-xs tracking-widest uppercase">{reg.session.exam.examName}</p>
                   </div>
                   <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-2 
                     ${reg.paymentStatus === 'Paid' ? 'bg-success/5 text-success border-success/10' : 'bg-danger/5 text-danger border-danger/10'}`}>
                     {reg.paymentStatus}
                   </div>
                </div>

                <div className="px-8 mt-4 grid grid-cols-2 gap-4">
                   <div className="bg-gray-50 rounded-2xl p-4">
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">App Number</p>
                      <p className="font-bold text-navy text-sm font-mono tracking-tighter">{reg.regId}</p>
                   </div>
                   <div className="bg-gray-50 rounded-2xl p-4">
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Reg Date</p>
                      <p className="font-bold text-navy text-sm tracking-tighter">{new Date(reg.regDate).toLocaleDateString()}</p>
                   </div>
                </div>

                <div className="mt-auto p-8 pt-10 flex flex-col gap-3">
                   <Link 
                     to={`/admit-card/${reg.regId}`}
                     className="w-full bg-navy text-white text-center py-4 rounded-2xl font-heading font-black text-sm uppercase tracking-widest hover:opacity-90 shadow-lg shadow-navy/20 transition group-hover:scale-[1.02]"
                   >
                     Download Admit Card
                   </Link>
                   <div className="grid grid-cols-2 gap-3">
                      <Link 
                        to={`/exam/${reg.regId}`}
                        className="bg-saffron text-white text-center py-4 rounded-2xl font-heading font-black text-sm uppercase tracking-widest hover:opacity-90 shadow-lg shadow-saffron/20 transition"
                      >
                        Launch Exam
                      </Link>
                      <Link 
                        to={`/result/${reg.regId}`}
                        className="bg-white text-navy border-2 border-navy text-center py-4 rounded-2xl font-heading font-black text-sm uppercase tracking-widest hover:bg-navy hover:text-white transition"
                      >
                        View Result
                      </Link>
                   </div>
                </div>
              </div>
            ))}

            {registrations.length === 0 && (
              <div className="col-span-full bg-white rounded-3xl p-20 border-4 border-dashed border-gray-100 flex flex-col items-center text-center">
                 <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">🖇️</span>
                 </div>
                 <h3 className="font-heading text-2xl font-black text-gray-400 uppercase tracking-tighter">No Active Registrations</h3>
                 <p className="text-gray-400 font-medium mt-2 max-w-sm">You haven't applied for any JEE Main 2025 sessions yet. Please check the notifications for registration windows.</p>
              </div>
            )}
          </div>
        )}
      </main>
      
      <footer className="mt-20 py-10 border-t border-gray-100 text-center">
         <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] mb-4">Official NTA Examination System</p>
         <div className="flex justify-center gap-8 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            <Link to="/" className="hover:text-navy transition">Public Home</Link>
            <a href="#" className="hover:text-navy transition">Support Helpline</a>
            <a href="#" className="hover:text-navy transition">NTA Main Site</a>
         </div>
      </footer>
    </div>
  );
}
