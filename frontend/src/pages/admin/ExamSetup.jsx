import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ExamSetup() {
  const [exams, setExams] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newExam, setNewExam] = useState({
    examId: '', examName: '', conductingBody: 'NTA', examType: 'CBT',
    paperType: 'Paper1', totalMarks: 300, academicYear: 2025, officialUrl: 'jeemain.nta.ac.in'
  });

  const [newSession, setNewSession] = useState({
    sessionId: '', examId: '', sessionName: '', regStartDate: '', regEndDate: '',
    admitCardDate: '', examStartDate: '', examEndDate: '', resultDate: '', status: 'Upcoming'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [e, s, sh] = await Promise.all([
        api.get('/admin/setup/exams'),
        api.get('/admin/setup/sessions'),
        api.get('/admin/setup/shifts')
      ]);
      setExams(e.data);
      setSessions(s.data);
      setShifts(sh.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch setup data', err);
      setLoading(false);
    }
  };

  const handleCreateExam = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/setup/exams', newExam);
      setNewExam({
         examId: '', examName: '', conductingBody: 'NTA', examType: 'CBT',
         paperType: 'Paper1', totalMarks: 300, academicYear: 2025, officialUrl: 'jeemain.nta.ac.in'
      });
      fetchData();
    } catch (err) { alert('Failed to create exam'); }
  };

  const handleCreateSession = async (e) => {
    e.preventDefault();
    try {
      // Backend expects a full Exam object inside Session for persistence if using standard JPA mapping
      // But for simplicity in request we might need to adjust or just pass the exam object
      const payload = { ...newSession, exam: exams.find(ex => ex.examId === newSession.examId) };
      await api.post('/admin/setup/sessions', payload);
      setNewSession({
         sessionId: '', examId: '', sessionName: '', regStartDate: '', regEndDate: '',
         admitCardDate: '', examStartDate: '', examEndDate: '', resultDate: '', status: 'Upcoming'
      });
      fetchData();
    } catch (err) { alert('Failed to create session'); }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await api.delete(`/admin/setup/${type}/${id}`);
      fetchData();
    } catch (err) { alert('Failed to delete'); }
  };

  if (loading) return <div className="p-10 font-heading text-2xl font-black text-navy animate-pulse">Loading Environment Data...</div>;

  return (
    <div className="space-y-16 max-w-6xl">
      {/* 1. Exam Configuration */}
      <section>
        <div className="flex items-center justify-between mb-8">
           <div>
              <h2 className="font-heading text-3xl font-black text-navy uppercase tracking-tighter">Exam Definitions</h2>
              <p className="text-gray-400 font-medium">Master records for annual examinations.</p>
           </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy text-white font-heading text-[10px] uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5 text-gray-300">ID</th>
                <th className="px-8 py-5">Exam Name</th>
                <th className="px-8 py-5">Year</th>
                <th className="px-8 py-5">Type</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {exams.map(ex => (
                <tr key={ex.examId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4 font-mono text-xs text-gray-400">{ex.examId}</td>
                  <td className="px-8 py-4 font-bold text-navy">{ex.examName}</td>
                  <td className="px-8 py-4 font-bold text-gray-500">{ex.academicYear}</td>
                  <td className="px-8 py-4">
                    <span className="bg-navy/5 text-navy px-3 py-1 rounded-full font-black text-[10px] uppercase tracking-widest">{ex.examType}</span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button onClick={() => handleDelete('exams', ex.examId)} className="text-danger font-black text-[10px] uppercase tracking-widest hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleCreateExam} className="bg-navy/5 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-6 border border-navy/10">
           <input required placeholder="Exam ID (e.g., JEE2025)" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm border border-navy/5" value={newExam.examId} onChange={e => setNewExam({...newExam, examId: e.target.value})} />
           <input required placeholder="Exam Name" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm border border-navy/5 col-span-2" value={newExam.examName} onChange={e => setNewExam({...newExam, examName: e.target.value})} />
           <button type="submit" className="bg-navy text-white font-heading font-black text-xs uppercase tracking-widest py-4 rounded-xl shadow-lg hover:shadow-navy/40 transition">Add Exam Record</button>
        </form>
      </section>

      {/* 2. Session Configuration */}
      <section>
        <div className="mb-8">
           <h2 className="font-heading text-3xl font-black text-navy uppercase tracking-tighter">Academic Sessions</h2>
           <p className="text-gray-400 font-medium">Windows of registration and examination dates.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy text-white font-heading text-[10px] uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">Session</th>
                <th className="px-8 py-5">Exam</th>
                <th className="px-8 py-5">Registration Window</th>
                <th className="px-8 py-5">Exam Window</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {sessions.map(sess => (
                <tr key={sess.sessionId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4 font-bold text-navy">{sess.sessionName}</td>
                  <td className="px-8 py-4 font-bold text-gray-500 text-xs">{sess.exam?.examName}</td>
                  <td className="px-8 py-4 text-xs font-medium text-gray-600 italic">
                    {sess.regStartDate} to {sess.regEndDate}
                  </td>
                  <td className="px-8 py-4 text-xs font-black text-success uppercase tracking-tighter">
                    {sess.examStartDate} to {sess.examEndDate}
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button onClick={() => handleDelete('sessions', sess.sessionId)} className="text-danger font-black text-[10px] uppercase tracking-widest hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {exams.length > 0 && (
          <form onSubmit={handleCreateSession} className="bg-saffron/5 p-8 rounded-3xl space-y-6 border border-saffron/10">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input required placeholder="Sess ID" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" value={newSession.sessionId} onChange={e => setNewSession({...newSession, sessionId: e.target.value})} />
                <input required placeholder="Session Name (e.g., Session 1)" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" value={newSession.sessionName} onChange={e => setNewSession({...newSession, sessionName: e.target.value})} />
                <select required className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" value={newSession.examId} onChange={e => setNewSession({...newSession, examId: e.target.value})}>
                   <option value="">Select Parent Exam</option>
                   {exams.map(ex => <option key={ex.examId} value={ex.examId}>{ex.examName}</option>)}
                </select>
                <select className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" value={newSession.status} onChange={e => setNewSession({...newSession, status: e.target.value})}>
                   <option value="Upcoming">Upcoming</option>
                   <option value="Ongoing">Ongoing</option>
                </select>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Reg Start</label>
                   <input required type="date" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" onChange={e => setNewSession({...newSession, regStartDate: e.target.value})} />
                </div>
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Reg End</label>
                   <input required type="date" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" onChange={e => setNewSession({...newSession, regEndDate: e.target.value})} />
                </div>
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Exam Start</label>
                   <input required type="date" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" onChange={e => setNewSession({...newSession, examStartDate: e.target.value})} />
                </div>
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Exam End</label>
                   <input required type="date" className="p-4 rounded-xl bg-white text-navy font-bold text-sm shadow-sm" onChange={e => setNewSession({...newSession, examEndDate: e.target.value})} />
                </div>
             </div>
             <button type="submit" className="w-full bg-saffron text-white font-heading font-black text-xs uppercase tracking-widest py-5 rounded-2xl shadow-lg hover:shadow-saffron/40 transition">Establish Session Window</button>
          </form>
        )}
      </section>
    </div>
  );
}
