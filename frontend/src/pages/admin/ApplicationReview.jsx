import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ApplicationReview() {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState('');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const { data } = await api.get('/admin/flow/sessions');
        setSessions(data);
      } catch (err) {
        console.error('Error fetching sessions', err);
      }
    };
    fetchSessions();
  }, []);

  const fetchApplications = async () => {
    if (!selectedSession) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/admin/flow/sessions/${selectedSession}/applications`);
      setApplications(data);
    } catch (err) {
      console.error('Error fetching applications', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [selectedSession]);

  const approveApplication = async (appId) => {
    try {
      await api.post(`/admin/flow/applications/${appId}/approve`);
      fetchApplications();
    } catch (err) {
      alert('Error approving application');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-heading font-bold text-navy mb-8 border-b-2 border-saffron pb-2">
        Review Applications
      </h2>
      
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
        <label className="block text-navy font-semibold mb-4 text-xl">Select Session</label>
        <select
          className="w-full md:w-1/2 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none bg-white font-semibold text-navy"
          value={selectedSession}
          onChange={(e) => setSelectedSession(e.target.value)}
        >
          <option value="">-- Choose a session --</option>
          {sessions.map((s) => (
            <option key={s.id} value={s.id}>{s.sessionName} ({s.status})</option>
          ))}
        </select>
      </div>

      {selectedSession && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          {loading ? (
            <div className="p-12 text-center text-navy font-bold">Loading applications...</div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-navy text-white font-heading">
                <tr>
                  <th className="px-6 py-4">Application ID</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Roll Number</th>
                  <th className="px-6 py-4">Exam Center</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {applications.length === 0 ? (
                  <tr><td colSpan="5" className="px-6 py-12 text-center text-gray-500">No applications found for this session</td></tr>
                ) : (
                  applications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50 transition-all">
                      <td className="px-6 py-4 font-mono text-sm">{app.id}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          app.status === 'APPROVED' ? 'bg-success/10 text-success' : 'bg-saffron/10 text-saffron'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-navy font-semibold">{app.rollNumber || 'Not Generated'}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{app.examCenter || 'Pending Allocation'}</td>
                      <td className="px-6 py-4">
                        {app.status !== 'APPROVED' ? (
                          <button
                            onClick={() => approveApplication(app.id)}
                            className="bg-navy text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-opacity-90 transition-all shadow-sm"
                          >
                            Approve & Generate Admit Card
                          </button>
                        ) : (
                          <span className="text-success font-bold text-sm flex items-center gap-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                            Finalized
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
