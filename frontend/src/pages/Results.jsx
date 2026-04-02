import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Results() {
  const { regId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    api.get(`/results/${regId}`)
      .then(res => {
        // API returns ApiResponse wrapper: { success, data, message }
        const payload = res.data.data ?? res.data;
        setResult(payload);
        setLoading(false);
      })
      .catch(err => {
        const msg = err.response?.data?.message || err.message || 'Result not yet declared';
        setErrorMsg(msg);
        setLoading(false);
      });
  }, [regId]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-bgBase animate-pulse">
      <h1 className="font-heading text-2xl text-navy">Fetching scorecard...</h1>
    </div>
  );

  if (errorMsg || !result) return (
    <div className="min-h-screen flex items-center justify-center bg-bgBase p-12">
      <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-lg w-full flex flex-col items-center">
        <div className="w-20 h-20 bg-saffron/10 rounded-full flex items-center justify-center mb-6">
           <span className="text-3xl text-saffron">⏳</span>
        </div>
        <h2 className="text-navy font-heading text-3xl font-black mb-3 lowercase tracking-tighter">Result Not Available</h2>
        <p className="text-gray-500 mb-4 font-medium leading-relaxed">
          {errorMsg || 'Your result has not been declared yet.'}
        </p>
        <p className="text-gray-400 text-sm mb-10 italic underline underline-offset-4 decoration-dashed decoration-saffron/30">
          Please submit your exam first, then check back here.
        </p>
        <button onClick={() => navigate('/dashboard')} className="w-full bg-navy text-white px-8 py-4 rounded-2xl font-bold font-heading text-sm shadow-xl hover:opacity-90 transition">Back to Dashboard</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 font-body text-gray-800">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="bg-navy rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden mb-8">
           <div className="absolute top-0 right-0 p-8">
              <div className="w-20 h-20 bg-saffron rounded-3xl rotate-[15deg] flex items-center justify-center font-heading font-black text-white text-2xl shadow-xl">JEE</div>
           </div>

           <h1 className="font-heading text-4xl font-black mb-1 uppercase tracking-tighter">Combined Scorecard</h1>
           <p className="text-blue-200 font-bold text-sm tracking-widest uppercase mb-2">Joint Entrance Examination (JEE Main) 2025</p>
           {result.sessionName && (
             <p className="text-saffron font-black text-xs tracking-widest uppercase mb-8 bg-white/10 inline-block px-4 py-1 rounded-full">
               📅 {result.sessionName}
             </p>
           )}

           <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-4">
              <div>
                 <p className="text-[10px] text-blue-300 font-black uppercase tracking-widest mb-1">Candidate ID</p>
                 <p className="font-bold text-2xl tracking-tighter text-blue-50 font-mono underline underline-offset-8 decoration-saffron/50">{result.registration.regId}</p>
              </div>
              <div>
                 <p className="text-[10px] text-blue-300 font-black uppercase tracking-widest mb-1">Declared On</p>
                 <p className="font-bold text-2xl tracking-tighter text-blue-50">{new Date(result.declaredAt).toLocaleDateString()} at {new Date(result.declaredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
           </div>
        </div>

        {/* NTA Score Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
           <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-navy/5 flex flex-col items-center">
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-4">Final NTA Score</p>
              <div className="text-6xl font-heading font-black text-navy leading-none mb-2 tracking-tighter">{result.overallNtaScore?.toFixed(7)}</div>
              <div className="bg-navy/5 px-4 py-1 rounded-full text-[10px] text-navy font-bold uppercase tracking-widest">Percentile Basis</div>
           </div>

           <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-saffron/5 flex flex-col items-center">
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-4">All India rank (CRL)</p>
              <div className="text-6xl font-heading font-black text-saffron leading-none mb-2 tracking-tighter">{result.crlRank || 'N/A'}</div>
              <div className="bg-saffron/5 px-4 py-1 rounded-full text-[10px] text-saffron font-bold uppercase tracking-widest">General Category</div>
           </div>

           <div className="bg-success rounded-3xl p-8 shadow-xl flex flex-col items-center text-white">
              <p className="text-[10px] text-white/50 font-black uppercase tracking-widest mb-4">Total Marks Secured</p>
              <div className="text-6xl font-heading font-black leading-none mb-2 tracking-tighter">{result.totalMarks}</div>
              <div className="bg-white/10 px-4 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-widest">Out of 300</div>
           </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 flex flex-col">
           <h3 className="font-heading font-black text-2xl text-navy mb-10 border-b-2 border-gray-50 pb-4 flex items-center justify-between">
              Subject Wise Performance
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Evaluation 2.1-X</span>
           </h3>

           <div className="space-y-8">
              {[
                ['Physics', result.physicsMarks],
                ['Chemistry', result.chemistryMarks],
                ['Maths', result.mathsMarks],
              ].map(([subject, marks]) => (
                <div key={subject} className="flex items-end justify-between gap-10">
                   <div className="flex-1">
                      <div className="flex justify-between items-center mb-3">
                         <span className="font-black text-lg text-gray-700 tracking-tight">{subject}</span>
                         <span className="font-black text-lg text-navy tracking-tighter">{marks} <span className="text-xs text-gray-400">/ 100</span></span>
                      </div>
                      <div className="w-full bg-gray-100 h-6 rounded-2xl overflow-hidden shadow-inner">
                         <div 
                           className={`h-full rounded-2xl shadow-lg transition-all duration-1000 
                             ${marks > 70 ? 'bg-success' : marks > 40 ? 'bg-navy' : 'bg-danger'}`}
                           style={{ width: `${Math.max(0, Math.min(100, marks))}%` }}
                         />
                      </div>
                   </div>
                </div>
              ))}
           </div>

           <div className="mt-16 bg-blue-50/50 border-2 border-dashed border-blue-200 rounded-3xl p-8">
              <h4 className="font-heading font-black text-navy text-lg mb-2">Category Specific Ranks</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-6">
                 <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">State Rank</p>
                    <p className="font-black text-xl text-gray-700 tracking-tighter">#210</p>
                 </div>
                 <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Category Rank</p>
                    <p className="font-black text-xl text-gray-700 tracking-tighter">#{result.categoryRank || 'N/A'}</p>
                 </div>
                 <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Gender Rank</p>
                    <p className="font-black text-xl text-gray-700 tracking-tighter">#1402</p>
                 </div>
                 <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Eligible for ADV</p>
                    <p className="font-black text-xl text-success tracking-tighter">YES</p>
                 </div>
              </div>
           </div>

           <footer className="mt-12 text-center text-gray-400 text-[10px] font-medium leading-relaxed max-w-2xl mx-auto uppercase tracking-widest">
              NTA does not issue physical results. This scorecard is a verified digital document. In case of any dispute, the results stored in the central NTA database shall be absolute.
           </footer>
        </div>
      </div>
    </div>
  );
}
