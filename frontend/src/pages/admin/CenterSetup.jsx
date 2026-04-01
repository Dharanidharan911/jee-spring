import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function CenterSetup() {
  const [centers, setCenters] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newCenter, setNewCenter] = useState({
    centerId: '', centerName: '', address: '', city: '', state: '', pincode: '', capacity: 250, centerType: 'Partner', isActive: 1
  });

  const [newShift, setNewShift] = useState({
    shiftId: '', sessionId: '', shiftDate: '', shiftType: 'Morning', startTime: '09:00', endTime: '12:00',
    durationMins: 180, totalQuestions: 90, totalMarks: 300
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [c, sh, s] = await Promise.all([
        api.get('/admin/setup/centers'),
        api.get('/admin/setup/shifts'),
        api.get('/admin/setup/sessions')
      ]);
      setCenters(c.data);
      setShifts(sh.data);
      setSessions(s.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch setup data', err);
      setLoading(false);
    }
  };

  const handleCreateCenter = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/setup/centers', newCenter);
      setNewCenter({
        centerId: '', centerName: '', address: '', city: '', state: '', pincode: '', capacity: 250, centerType: 'Partner', isActive: 1
      });
      fetchData();
    } catch (err) { alert('Failed to create center'); }
  };

  const handleCreateShift = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...newShift, session: sessions.find(s => s.sessionId === newShift.sessionId) };
      await api.post('/admin/setup/shifts', payload);
      setNewShift({
        shiftId: '', sessionId: '', shiftDate: '', shiftType: 'Morning', startTime: '09:00', endTime: '12:00',
        durationMins: 180, totalQuestions: 90, totalMarks: 300
      });
      fetchData();
    } catch (err) { alert('Failed to create shift'); }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await api.delete(`/admin/setup/${type}/${id}`);
      fetchData();
    } catch (err) { alert('Failed to delete'); }
  };

  if (loading) return <div className="p-10 font-heading text-2xl font-black text-navy animate-pulse">Loading Infrastructure Data...</div>;

  return (
    <div className="space-y-16 max-w-6xl">
      {/* 1. Center Configuration */}
      <section>
        <div className="mb-8">
           <h2 className="font-heading text-3xl font-black text-navy uppercase tracking-tighter">Test Infrastructure</h2>
           <p className="text-gray-400 font-medium">Exam centers and physical capacities.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy text-white font-heading text-[10px] uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">Center Name</th>
                <th className="px-8 py-5">City</th>
                <th className="px-8 py-5">Capacity</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {centers.map(c => (
                <tr key={c.centerId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4 font-bold text-navy text-sm uppercase">{c.centerName}</td>
                  <td className="px-8 py-4 font-bold text-gray-400 text-xs">{c.city}, {c.state}</td>
                  <td className="px-8 py-4 font-black text-navy">{c.capacity}</td>
                  <td className="px-8 py-4">
                    <span className={`px-3 py-1 rounded-full font-black text-[10px] uppercase tracking-widest 
                      ${c.isActive ? 'bg-success/5 text-success' : 'bg-danger/5 text-danger'}`}>
                      {c.isActive ? 'Active' : 'Maintenance'}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button onClick={() => handleDelete('centers', c.centerId)} className="text-danger font-black text-[10px] uppercase tracking-widest hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleCreateCenter} className="bg-navy/5 p-8 rounded-3xl space-y-6 border border-navy/10">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input required placeholder="Center ID" className="p-4 rounded-xl shadow-sm bg-white" value={newCenter.centerId} onChange={e => setNewCenter({...newCenter, centerId: e.target.value})} />
              <input required placeholder="Center Name" className="col-span-2 p-4 rounded-xl shadow-sm bg-white" value={newCenter.centerName} onChange={e => setNewCenter({...newCenter, centerName: e.target.value})} />
              <input required type="number" placeholder="Capacity" className="p-4 rounded-xl shadow-sm bg-white" value={newCenter.capacity} onChange={e => setNewCenter({...newCenter, capacity: parseInt(e.target.value)})} />
           </div>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input required placeholder="Address" className="col-span-2 p-4 rounded-xl shadow-sm bg-white" value={newCenter.address} onChange={e => setNewCenter({...newCenter, address: e.target.value})} />
              <input required placeholder="City" className="p-4 rounded-xl shadow-sm bg-white" value={newCenter.city} onChange={e => setNewCenter({...newCenter, city: e.target.value})} />
              <input required placeholder="Pincode" className="p-4 rounded-xl shadow-sm bg-white" value={newCenter.pincode} onChange={e => setNewCenter({...newCenter, pincode: e.target.value})} />
           </div>
           <button type="submit" className="w-full bg-navy text-white font-heading font-black text-xs uppercase tracking-widest py-5 rounded-2xl shadow-lg border border-navy shadow-navy/20">Onboard New Test Center</button>
        </form>
      </section>

      {/* 2. Shift Configuration */}
      <section>
        <div className="mb-8">
           <h2 className="font-heading text-3xl font-black text-navy uppercase tracking-tighter">Shift Management</h2>
           <p className="text-gray-400 font-medium">Daily examination time slots.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10">
          <table className="w-full text-left border-collapse">
            <thead className="bg-navy text-white font-heading text-[10px] uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Shift Type</th>
                <th className="px-8 py-5">Time Slot</th>
                <th className="px-8 py-5">Session</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {shifts.map(sh => (
                <tr key={sh.shiftId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4 font-bold text-navy">{sh.shiftDate}</td>
                  <td className="px-8 py-4 font-black uppercase text-[10px] text-gray-500 tracking-widest">{sh.shiftType}</td>
                  <td className="px-8 py-4 font-bold text-navy text-xs">{sh.startTime} - {sh.endTime}</td>
                  <td className="px-8 py-4 font-bold text-gray-400 italic text-[10px]">{sh.session?.sessionName}</td>
                  <td className="px-8 py-4 text-right">
                    <button onClick={() => handleDelete('shifts', sh.shiftId)} className="text-danger font-black text-[10px] uppercase tracking-widest hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sessions.length > 0 && (
          <form onSubmit={handleCreateShift} className="bg-success/5 p-8 rounded-3xl space-y-6 border border-success/10">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input required placeholder="Shift ID" className="p-4 rounded-xl shadow-sm bg-white" value={newShift.shiftId} onChange={e => setNewShift({...newShift, shiftId: e.target.value})} />
                <select required className="p-4 rounded-xl shadow-sm bg-white font-bold" value={newShift.sessionId} onChange={e => setNewShift({...newShift, sessionId: e.target.value})}>
                   <option value="">Select Session</option>
                   {sessions.map(s => <option key={s.sessionId} value={s.sessionId}>{s.sessionName} ({s.exam?.examName})</option>)}
                </select>
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Shift Date</label>
                   <input required type="date" className="p-4 rounded-xl shadow-sm bg-white font-bold" value={newShift.shiftDate} onChange={e => setNewShift({...newShift, shiftDate: e.target.value})} />
                </div>
                <select className="p-4 rounded-xl shadow-sm bg-white font-bold" value={newShift.shiftType} onChange={e => setNewShift({...newShift, shiftType: e.target.value})}>
                   <option value="Morning">Morning</option>
                   <option value="Afternoon">Afternoon</option>
                </select>
             </div>
             <button type="submit" className="w-full bg-success text-white font-heading font-black text-xs uppercase tracking-widest py-5 rounded-2xl shadow-lg shadow-success/20">Register Exam Shift</button>
          </form>
        )}
      </section>
    </div>
  );
}
