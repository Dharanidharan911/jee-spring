import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdmitCardDownload() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAllSessions = async () => {
      try {
        const { data } = await api.get('/admin/flow/sessions');
        setSessions(data);
      } catch (err) {
        console.error('Error fetching sessions', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllSessions();
  }, []);

  const handleDownload = async (sessionId) => {
    try {
      const { data } = await api.get(`/candidate/flow/admit-card/${sessionId}`);
      alert(`Admit Card for Roll Number ${data.rollNumber} downloaded successfully! Located at ${data.examCenter}.`);
      // In a real app, this would trigger a PDF download.
    } catch (err) {
      alert(err.response?.data?.message || 'Error downloading admit card');
    }
  };

  const isWindowActive = (session) => {
    const now = new Date();
    const start = new Date(session.admitCardWindowStart);
    const end = new Date(session.admitCardWindowEnd);
    return now >= start && now <= end;
  };

  if (loading) return <div className="p-12 text-center text-navy font-bold">Checking sessions...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-heading font-bold text-navy mb-8 border-b-2 border-saffron pb-2">
        Admit Card Center
      </h2>
      
      <div className="space-y-6">
        {sessions.map((s) => {
          const active = isWindowActive(s);
          return (
            <div key={s.id} className={`bg-white rounded-2xl shadow-lg border p-8 flex flex-col md:flex-row justify-between items-center gap-6 ${!active ? 'opacity-70 contrast-75' : 'border-success/30'}`}>
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-navy mb-2">{s.sessionName}</h3>
                <div className="text-sm text-gray-500 font-medium">
                  Window: {new Date(s.admitCardWindowStart).toLocaleString()} - 
                  {new Date(s.admitCardWindowEnd).toLocaleString()}
                </div>
                {!active && (
                  <div className="mt-2 text-danger font-bold text-xs uppercase flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                    Window Closed / Not Started
                  </div>
                )}
              </div>
              
              <button
                onClick={() => handleDownload(s.id)}
                disabled={!active}
                className={`w-full md:w-auto px-10 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 ${
                  active ? 'bg-success text-white hover:bg-opacity-90' : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                Download Admit Card
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
