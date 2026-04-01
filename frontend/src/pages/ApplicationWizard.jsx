import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Stepper from '../components/Stepper';

export default function ApplicationWizard() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Academic, 2: Choices, 3: Review
  
  const [formData, setFormData] = useState({
    sessionId: sessionId,
    boardName: '',
    passingYear: 2024,
    class12Rollno: '',
    totalMarks12: 500,
    pcmPercentage: 0,
    paperTypes: [],
    cityPreferences: ['', '', '']
  });

  const steps = [
    { label: 'Academic', sub: 'Class 12 Details' },
    { label: 'Choices',  sub: 'Papers & Cities' },
    { label: 'Payment',  sub: 'Confirm & Pay' }
  ];

  const handlePaperToggle = (type) => {
    setFormData(prev => ({
      ...prev,
      paperTypes: prev.paperTypes.includes(type)
        ? prev.paperTypes.filter(t => t !== type)
        : [...prev.paperTypes, type]
    }));
  };

  const handleCityChange = (idx, val) => {
    const newCities = [...formData.cityPreferences];
    newCities[idx] = val;
    setFormData({ ...formData, cityPreferences: newCities });
  };

  const handleSubmit = async () => {
    try {
      await api.post('/registrations/apply', formData);
      alert('Application Submitted Successfully!');
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Submission failed');
    }
  };

  return (
    <div className="min-h-screen bg-bgBase font-body py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="font-heading text-5xl font-black text-navy uppercase tracking-tighter mb-4 decoration-saffron decoration-8 underline underline-offset-8">JEE Main 2025 Application</h1>
          <p className="text-gray-400 font-medium">Please ensure all details match your official documents.</p>
        </header>

        <Stepper activeStep={step - 1} steps={steps} />

        <div className="bg-white rounded-[2.5rem] shadow-2xl p-12 border border-gray-100 min-h-[500px] flex flex-col">
          {/* Step 1: Academic */}
          {step === 1 && (
            <div className="animate-in slide-in-from-right duration-500">
              <h2 className="font-heading text-3xl font-black text-navy mb-8 tracking-tight uppercase">Step 1: Academic Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 ml-2">School Board Name</label>
                  <input 
                    required 
                    className="p-5 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-navy focus:bg-white transition-all outline-none font-bold text-navy" 
                    placeholder="e.g. CBSE, ICSE, State Board"
                    value={formData.boardName}
                    onChange={e => setFormData({...formData, boardName: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Passing Year</label>
                  <input 
                    required type="number" 
                    className="p-5 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-navy focus:bg-white transition-all outline-none font-bold text-navy" 
                    value={formData.passingYear}
                    onChange={e => setFormData({...formData, passingYear: parseInt(e.target.value)})}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Class 12 Roll Number</label>
                  <input 
                    required 
                    className="p-5 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-navy focus:bg-white transition-all outline-none font-bold text-navy" 
                    placeholder="As per admit card"
                    value={formData.class12Rollno}
                    onChange={e => setFormData({...formData, class12Rollno: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 ml-2">PCM Percentage (%)</label>
                  <input 
                    required type="number" step="0.01"
                    className="p-5 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-navy focus:bg-white transition-all outline-none font-bold text-navy" 
                    value={formData.pcmPercentage}
                    onChange={e => setFormData({...formData, pcmPercentage: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Choices */}
          {step === 2 && (
            <div className="animate-in slide-in-from-right duration-500">
               <h2 className="font-heading text-3xl font-black text-navy mb-8 tracking-tight uppercase">Step 2: Choices & Preferences</h2>
               
               <div className="mb-10">
                  <p className="text-[10px] font-black uppercase text-gray-400 ml-2 mb-4 tracking-widest">Select Paper Types</p>
                  <div className="flex flex-wrap gap-4">
                    {['Paper1', 'Paper2A', 'Paper2B'].map(paper => (
                      <button 
                        key={paper}
                        onClick={() => handlePaperToggle(paper)}
                        className={`px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all 
                        ${formData.paperTypes.includes(paper) ? 'bg-navy border-navy text-white shadow-lg' : 'bg-white border-gray-100 text-gray-400 hover:border-navy/20'}`}
                      >
                        {paper === 'Paper1' ? 'B.E./B.Tech' : paper === 'Paper2A' ? 'B.Arch' : 'B.Planning'}
                      </button>
                    ))}
                  </div>
               </div>

               <div className="space-y-6">
                  <p className="text-[10px] font-black uppercase text-gray-400 ml-2 mb-2 tracking-widest">Test City Preferences</p>
                  {[0,1,2].map(i => (
                    <div key={i} className="flex items-center gap-4">
                       <span className="w-10 h-10 rounded-full bg-navy/5 text-navy flex items-center justify-center font-black text-xs">{i+1}</span>
                       <select 
                         className="flex-1 p-5 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-navy focus:bg-white outline-none font-bold text-navy"
                         value={formData.cityPreferences[i]}
                         onChange={e => handleCityChange(i, e.target.value)}
                       >
                          <option value="">Select City Choice {i+1}</option>
                          <option value="Chennai">Chennai</option>
                          <option value="Delhi">New Delhi</option>
                          <option value="Mumbai">Mumbai</option>
                          <option value="Bangalore">Bangalore</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Kolkata">Kolkata</option>
                       </select>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="animate-in slide-in-from-right duration-500 text-center">
               <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-success/20">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
               </div>
               <h2 className="font-heading text-4xl font-black text-navy mb-4 tracking-tighter uppercase italic">Status: Verified</h2>
               <p className="text-gray-400 font-medium mb-10 italic">Your examination fee of INR {formData.paperTypes.length * 500} has been <span className="text-success font-black uppercase">Auto-Waived</span> for this portal prototype.</p>
               
               <div className="bg-gray-50 rounded-3xl p-8 text-left grid grid-cols-2 gap-8 mb-10 border border-gray-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                     <span className="text-4xl">🛡️</span>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-gray-400 mb-2">School Board</h4>
                    <p className="font-bold text-navy uppercase">{formData.boardName}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-gray-400 mb-2">Paper Selection</h4>
                    <p className="font-black text-navy uppercase text-xs">{formData.paperTypes.join(', ')}</p>
                  </div>
               </div>

               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic mb-4">Click below to finalize your secure registration.</p>
            </div>
          )}

          <div className="mt-auto pt-10 flex justify-between gap-4">
            {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="px-10 py-5 rounded-2xl font-heading font-black text-xs uppercase tracking-widest border-2 border-navy text-navy hover:bg-navy hover:text-white transition-all shadow-xl shadow-navy/5"
              >
                Back
              </button>
            )}
            
            {step < 3 ? (
              <button 
                onClick={() => setStep(step + 1)}
                className="ml-auto px-10 py-5 rounded-2xl font-heading font-black text-xs uppercase tracking-widest bg-navy text-white hover:opacity-90 transition-all shadow-2xl shadow-navy/20"
              >
                Next Step
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                className="ml-auto px-12 py-5 rounded-2xl font-heading font-black text-xs uppercase tracking-widest bg-success text-white hover:opacity-90 transition-all shadow-2xl shadow-success/30 uppercase italic"
              >
                Complete Application
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
