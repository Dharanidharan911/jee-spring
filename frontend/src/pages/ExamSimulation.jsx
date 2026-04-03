import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ExamSimulation() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);
  const [rawScore, setRawScore] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sessionRes, resultRes] = await Promise.all([
          api.get('/admin/flow/sessions'),
          api.get(`/candidate/flow/results/${sessionId}`)
        ]);
        
        const currentSession = sessionRes.data.find(s => s.id === sessionId);
        setSession(currentSession);
        
        if (resultRes.data) {
          setAlreadySubmitted(true);
          setRawScore(resultRes.data.rawScore);
        }
      } catch (err) {
        console.error('Error fetching exam data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [sessionId]);

  const handleSubmit = async () => {
    if (alreadySubmitted) return;
    setSubmitting(true);
    try {
      await api.post('/candidate/flow/exam/submit', {
        sessionId,
        rawScore: Math.floor(Math.random() * 300) // Mock score generation
      });
      alert('Exam submitted successfully! Results will be published once 3 candidates have submitted.');
      setAlreadySubmitted(true);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Error submitting exam');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-navy font-bold">Initializing Exam Environment...</div>;
  if (!session) return <div className="p-12 text-center text-danger font-bold">Invalid Session</div>;

  return (
    <div className="min-h-screen bg-bgBase p-8">
      <div className="max-w-4xl mx-auto">
        <header className="bg-navy rounded-2xl p-8 text-white mb-8 shadow-xl flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold uppercase tracking-widest">{session.sessionName}</h2>
            <p className="text-saffron font-semibold">CBT Simulation Environment</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-80 uppercase font-bold tracking-widest">Time Remaining</p>
            <p className="text-2xl font-mono">03:00:00</p>
          </div>
        </header>

        <main className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-100 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-saffron/10 rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          
          <h3 className="text-2xl font-bold text-navy mb-4">Secure Examination Portal</h3>
          <p className="text-gray-600 mb-12 max-w-lg">
            This is a simulated exam environment. Click the button below to submit your mock responses. 
            Remember, you can only submit your exam **once** per session.
          </p>

          {alreadySubmitted ? (
            <div className="w-full">
              <div className="bg-success text-white py-4 px-8 rounded-2xl font-bold text-lg mb-4 flex items-center justify-center gap-2">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Exam Already Submitted
              </div>
              <p className="text-navy font-semibold">Your responses have been recorded. Result processing is in progress.</p>
            </div>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-12 py-4 bg-navy text-white text-xl font-bold rounded-2xl hover:bg-saffron transition-all transform active:scale-95 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed group flex items-center gap-4"
            >
              {submitting ? 'Submitting Responses...' : 'Finish & Submit Exam'}
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          )}

          <div className="mt-12 grid grid-cols-2 gap-8 w-full border-t border-gray-100 pt-12">
            <div className="text-left">
              <p className="text-xs uppercase font-bold text-gray-400">Total Questions</p>
              <p className="text-xl font-bold text-navy">75</p>
            </div>
            <div className="text-left">
              <p className="text-xs uppercase font-bold text-gray-400">System ID</p>
              <p className="text-xl font-bold text-navy">NTA-SIM-082</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
