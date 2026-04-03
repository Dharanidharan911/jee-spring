import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AvailableSessions() {
  const [sessions, setSessions] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(null);

  const fetchData = async () => {
    try {
      const [sessionsRes, appsRes] = await Promise.all([
        api.get('/candidate/flow/sessions/available'),
        api.get('/candidate/flow/results/my') // We can use this to see where we applied
      ]);
      setSessions(sessionsRes.data);
      // Wait, there's no direct "my applications" endpoint in the new flow yet, 
      // but we can infer from results or add a new one. 
      // For now, let's just show available sessions.
    } catch (err) {
      console.error('Error fetching sessions', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApply = async (sessionId) => {
    setApplying(sessionId);
    try {
      await api.post(`/candidate/flow/apply/${sessionId}`);
      alert('Application successful! Wait for admin approval.');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error applying for session');
    } finally {
      setApplying(null);
    }
  };

  if (loading) return <div className="p-12 text-center text-navy font-bold">Loading available sessions...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-heading font-bold text-navy mb-8 border-b-2 border-saffron pb-2">
        JEE Main - Available Sessions
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sessions.length === 0 ? (
          <div className="md:col-span-2 p-12 bg-white rounded-xl shadow text-center text-gray-500">
            No active sessions available for registration at this time.
          </div>
        ) : (
          sessions.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col group hover:shadow-2xl transition-all">
              <div className="bg-navy p-6 flex justify-between items-center">
                <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider">{s.sessionName}</h3>
                <span className="bg-success text-white px-3 py-1 rounded-full text-xs font-bold uppercase">Open</span>
              </div>
              <div className="p-8 flex-grow space-y-4">
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="p-2 bg-gray-50 rounded-lg">
                    <svg className="w-6 h-6 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-7h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-400">Application Capacity</p>
                    <p className="font-semibold text-navy">{s.capacity} Candidates Max</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-600">
                  <div className="p-2 bg-gray-50 rounded-lg">
                    <svg className="w-6 h-6 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-400">Admit Card Window</p>
                    <p className="font-semibold text-navy text-sm">
                      Starts: {new Date(s.admitCardWindowStart).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => handleApply(s.id)}
                    disabled={applying === s.id}
                    className="w-full bg-navy text-white py-3 rounded-xl font-bold hover:bg-saffron transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    {applying === s.id ? 'Processing...' : 'Apply Now'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
