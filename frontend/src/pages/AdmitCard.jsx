import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AdmitCard() {
  const { regId } = useParams();
  const navigate = useNavigate();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const printRef = useRef();

  useEffect(() => {
    api.get(`/registrations/${regId}/admit-card`)
      .then(res => {
        setCard(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Admit card not found');
        setLoading(false);
      });
  }, [regId]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-bgBase animate-pulse">
      <h1 className="font-heading text-2xl text-navy">Generating Admit Card...</h1>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-bgBase p-6">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">
        <h2 className="text-danger font-heading text-2xl mb-4 font-bold">Access Denied</h2>
        <p className="text-gray-600 mb-8 font-medium">{error}</p>
        <button onClick={() => navigate('/dashboard')} className="w-full bg-navy text-white px-6 py-3 rounded-xl font-bold shadow-lg">Back to Dashboard</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 flex flex-col items-center print:bg-white print:p-0">
      <div className="max-w-4xl w-full flex justify-between items-center mb-8 print:hidden">
        <button onClick={() => navigate('/dashboard')} className="text-navy font-bold flex items-center gap-2 hover:translate-x-[-4px] transition">
          ← Dashboard
        </button>
        <button onClick={handlePrint} className="bg-navy text-white px-8 py-3 rounded-xl font-bold font-heading text-sm shadow-xl hover:opacity-90 transition">
          🖨️ Print Admit Card
        </button>
      </div>

      <div ref={printRef} className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl p-10 border-4 border-navy relative print:shadow-none print:border-none print:max-w-none print:p-8">
        {/* NTA Watermark (Decorative in CSS) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none overflow-hidden">
           <span className="text-[200px] font-heading font-black rotate-[-45deg] select-none uppercase">NTA</span>
        </div>

        {/* Header */}
        <header className="flex items-center justify-between border-b-4 border-saffron pb-8 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-navy rounded-2xl flex items-center justify-center shadow-lg print:w-16 print:h-16">
              <span className="text-white font-heading font-black text-2xl">NTA</span>
            </div>
            <div>
              <h1 className="font-heading text-3xl font-black text-navy uppercase tracking-tighter leading-tight">{card.examName}</h1>
              <p className="text-saffron font-bold text-sm uppercase tracking-widest">{card.sessionName}</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="font-heading text-4xl font-black text-navy border-b-2 border-navy">ADMIT CARD</h2>
            <p className="text-gray-500 font-bold text-xs mt-1 uppercase tracking-widest">Candidate Copy</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Candidate Photo Placeholder */}
          <div className="flex flex-col items-center gap-4 py-4 px-6 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
             <div className="w-32 h-40 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 font-bold text-xs text-center p-4">
               Affix Recent Photograph
             </div>
             <div className="w-full h-12 bg-gray-200 rounded flex items-center justify-center">
               <span className="text-gray-400 font-mono text-[10px]">Candidate's Signature</span>
             </div>
          </div>

          {/* Details */}
          <div className="md:col-span-2 grid grid-cols-2 gap-y-6 gap-x-10 text-sm">
            {[
              ['Application No.', card.regId, 'text-navy font-black text-lg'],
              ['Candidate Name', card.fullName, 'text-gray-800 font-bold text-lg'],
              ['Date of Birth', card.dob, 'font-medium'],
              ['Gender', card.gender, 'font-medium'],
              ['Category', card.category, 'font-medium'],
              ['Student ID', card.studentId, 'font-medium'],
              ['Phone Number', card.phone, 'font-medium'],
              ['Email Address', card.email, 'font-medium font-mono'],
            ].map(([label, value, cls]) => (
              <div key={label} className="border-b border-gray-100 pb-2">
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">{label}</p>
                <p className={`${cls}`}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule & Venue */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-navy rounded-2xl p-8 text-white shadow-lg space-y-6">
            <h3 className="font-heading font-black text-xl border-b border-white/20 pb-2">Examination Schedule</h3>
            <div className="grid grid-cols-2 gap-4">
               {[
                 ['Date of Exam', card.shiftDate],
                 ['Shift Type', card.shiftType],
                 ['Gate Closing', '08:30 AM'],
                 ['Exam Timing', `${card.startTime} - ${card.endTime}`],
               ].map(([lbl, val]) => (
                 <div key={lbl}>
                   <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mb-1">{lbl}</p>
                   <p className="font-bold text-base">{val}</p>
                 </div>
               ))}
            </div>
            <div className="pt-4 border-t border-white/20">
               <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mb-2">Assigned Seat Number</p>
               <p className="text-4xl font-heading font-black text-saffron leading-none tracking-tighter">{card.seatNumber}</p>
            </div>
          </div>

          <div className="bg-white border-2 border-navy/10 rounded-2xl p-8 space-y-6">
            <h3 className="font-heading font-black text-xl text-navy border-b border-gray-100 pb-2">Test Center Venue</h3>
            <div>
               <p className="text-gray-800 font-black text-lg mb-2">{card.centerName}</p>
               <p className="text-gray-500 font-medium leading-relaxed">{card.centerAddress}, {card.centerCity}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-[10px] text-gray-400 font-medium">
               Note: Coordinates and navigation links are available on the digital dashboard.
            </div>
          </div>
        </section>

        {/* Footer info */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-[10px] text-gray-400 font-medium grid grid-cols-3 gap-8">
           <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-gray-100 rounded-full"></div>
              <p className="font-bold">Director (NTA)</p>
           </div>
           <p className="col-span-2 italic text-justify leading-normal">
              Disclaimer: This admit card is issued provisionally. NTA reserves the right to cancel the candidature at any stage if 
              discrepancies are found. Electronic gadgets, bags, and study materials are strictly prohibited inside the hall.
           </p>
        </footer>
      </div>
    </div>
  );
}
