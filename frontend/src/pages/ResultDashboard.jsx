import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ResultDashboard() {
  const [results, setResults] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resultsRes, sessionsRes] = await Promise.all([
          api.get('/candidate/flow/results/my'),
          api.get('/admin/flow/sessions')
        ]);
        setResults(resultsRes.data);
        setSessions(sessionsRes.data);
      } catch (err) {
        console.error('Error fetching results', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getSessionName = (id) => sessions.find(s => s.id === id)?.sessionName || 'Unknown Session';

  if (loading) return <div className="p-12 text-center text-navy font-bold">Fetching scores...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-heading font-bold text-navy mb-8 border-b-2 border-saffron pb-2">
        JEE Performance Dashboard
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {results.length === 0 ? (
          <div className="md:col-span-2 p-12 bg-white rounded-xl shadow text-center text-gray-500">
            No exam submissions found. Go to Dashboard and Apply for a session!
          </div>
        ) : (
          results.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col group hover:shadow-2xl transition-all">
              <div className="bg-navy p-6 flex justify-between items-center">
                <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider">{getSessionName(r.sessionId)}</h3>
                <span className={`px-4 py-1 rounded-full text-xs font-bold ${
                  r.status === 'PUBLISHED' ? 'bg-success text-white' : 'bg-saffron text-white border-2 border-white'
                }`}>
                  {r.status}
                </span>
              </div>
              <div className="p-12 flex-grow space-y-8 flex flex-col items-center">
                {r.status === 'PENDING' ? (
                  <div className="text-center py-12">
                     <svg className="animate-pulse w-16 h-16 text-saffron mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                     <h4 className="text-2xl font-bold text-navy mb-2">Results Processing</h4>
                     <p className="text-gray-500">Percentile calculation will trigger once 3 candidates submit. Check back later.</p>
                  </div>
                ) : (
                  <div className="w-full space-y-12">
                    <div className="grid grid-cols-2 gap-12 w-full text-center">
                      <div className="bg-gray-50 p-6 rounded-3xl group-hover:bg-success/5 transition-all">
                        <p className="text-xs font-bold uppercase text-gray-400 mb-2">Percentile</p>
                        <p className="text-4xl font-heading font-black text-success">{r.percentile?.toFixed(4)}%</p>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-3xl group-hover:bg-navy/5 transition-all">
                        <p className="text-xs font-bold uppercase text-gray-400 mb-2">All India Rank</p>
                        <p className="text-4xl font-heading font-black text-navy">#{r.rank}</p>
                      </div>
                    </div>
                    
                    <div className="bg-navy rounded-2xl p-6 text-white flex justify-between items-center shadow-lg transform group-hover:scale-105 transition-all">
                       <div>
                         <p className="text-xs opacity-70 uppercase font-bold">Raw Score</p>
                         <p className="text-2xl font-bold">{r.rawScore} / 300</p>
                       </div>
                       <div className="text-right">
                         <p className="text-xs opacity-70 uppercase font-bold">Qualification</p>
                         <p className="text-2xl font-bold text-saffron">ELIGIBLE</p>
                       </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
