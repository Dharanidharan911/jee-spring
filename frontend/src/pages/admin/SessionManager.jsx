import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function SessionManager() {
  const [sessions, setSessions] = useState([]);
  const [formData, setFormData] = useState({
    sessionName: '',
    capacity: 100,
    admitCardWindowStart: '',
    admitCardWindowEnd: '',
    status: 'UPCOMING'
  });

  const fetchSessions = async () => {
    try {
      const { data } = await api.get('/admin/flow/sessions');
      setSessions(data);
    } catch (err) {
      console.error('Error fetching sessions', err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/flow/sessions', formData);
      fetchSessions();
      setFormData({
        sessionName: '',
        capacity: 100,
        admitCardWindowStart: '',
        admitCardWindowEnd: '',
        status: 'UPCOMING'
      });
    } catch (err) {
      alert('Error creating session');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      <section>
        <h2 className="text-3xl font-heading font-bold text-navy mb-8 border-b-2 border-saffron pb-2">
          Create New Session
        </h2>
        
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-navy font-semibold">Session Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none"
                value={formData.sessionName}
                onChange={(e) => setFormData({ ...formData, sessionName: e.target.value })}
                placeholder="Ex: April 2026 Session"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-navy font-semibold">Capacity</label>
              <input
                type="number"
                required
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-navy font-semibold">Admit Card Window Start</label>
              <input
                type="datetime-local"
                required
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none"
                value={formData.admitCardWindowStart}
                onChange={(e) => setFormData({ ...formData, admitCardWindowStart: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-navy font-semibold">Admit Card Window End</label>
              <input
                type="datetime-local"
                required
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none"
                value={formData.admitCardWindowEnd}
                onChange={(e) => setFormData({ ...formData, admitCardWindowEnd: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-navy font-semibold">Status</label>
              <select
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none bg-white"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="UPCOMING">Upcoming</option>
                <option value="ACTIVE">Active</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 bg-navy text-white font-bold rounded-lg hover:bg-opacity-90 transition-all shadow-md"
              >
                Create Session
              </button>
            </div>
          </form>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-heading font-bold text-navy mb-6">Existing Sessions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((s) => (
            <div key={s.id} className="bg-white rounded-xl p-6 shadow border-l-4 border-saffron">
              <h4 className="text-xl font-bold text-navy mb-2">{s.sessionName}</h4>
              <div className="text-sm space-y-1 text-gray-600">
                <p><span className="font-semibold">ID:</span> {s.id}</p>
                <p><span className="font-semibold">Capacity:</span> {s.capacity}</p>
                <p><span className="font-semibold">Status:</span> 
                  <span className={`ml-2 px-2 py-0.5 rounded text-xs text-white ${
                    s.status === 'ACTIVE' ? 'bg-success' : 'bg-gray-400'
                  }`}>{s.status}</span>
                </p>
                <p className="pt-2 text-xs">
                  Window: {new Date(s.admitCardWindowStart).toLocaleString()} - 
                  {new Date(s.admitCardWindowEnd).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
