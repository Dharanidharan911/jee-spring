import { useState } from 'react';
import api from '../../services/api';

export default function CandidateManager() {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/admin/flow/candidates/register', formData);
      setMessage(`Candidate ${data.fullName} registered successfully! App No: ${data.applicationNumber}`);
      setIsError(false);
      setFormData({ fullName: '', email: '', password: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error registering candidate');
      setIsError(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-heading font-bold text-navy mb-8 border-b-2 border-saffron pb-2">
        Manual Candidate Registration
      </h2>
      
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-navy font-semibold">Full Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none transition-all"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Ex: Rajesh Kumar"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-navy font-semibold">Email Address</label>
              <input
                type="email"
                required
                className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none transition-all"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="rajesh@example.com"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="block text-navy font-semibold">Login Password</label>
            <input
              type="password"
              required
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-navy outline-none transition-all"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-navy text-white font-bold rounded-lg hover:bg-opacity-90 transition-all shadow-md"
          >
            Register Candidate
          </button>
        </form>

        {message && (
          <div className={`mt-6 p-4 rounded-lg flex items-center gap-3 ${isError ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success'}`}>
            {isError ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            )}
            <span className="font-semibold">{message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
