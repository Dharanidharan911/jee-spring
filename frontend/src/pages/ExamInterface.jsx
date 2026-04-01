import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ExamProvider, useExam } from '../context/ExamContext';
import Timer from '../components/Timer';
import QuestionPalette from '../components/QuestionPalette';

function ExamBody() {
  const { 
    questions, currentIndex, setCurrentIndex, 
    responses, saveResponse, submitExam, status 
  } = useExam();
  
  const navigate = useNavigate();
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center h-screen bg-bgBase animate-pulse">
        <h1 className="font-heading text-2xl text-navy">Syncing with exam server...</h1>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="flex items-center justify-center h-screen bg-bgBase">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
          <h2 className="text-danger font-heading text-2xl mb-4">Exam Unavailable</h2>
          <p className="text-gray-600 mb-6 font-medium">Please contact technical support or your invigilator.</p>
          <button onClick={() => navigate('/dashboard')} className="bg-navy text-white px-6 py-2 rounded-lg font-semibold">Back to Dashboard</button>
        </div>
      </div>
    );
  }

  const q = questions[currentIndex];
  const r = responses[q.id] || { isAttempted: false, isMarkedReview: false };

  const handleOptionChange = (opt) => {
    saveResponse(q.id, { 
      selectedOption: opt, 
      isAttempted: true, 
      isMarkedReview: r.isMarkedReview 
    });
  };

  const clearResponse = () => {
    saveResponse(q.id, { 
      selectedOption: null, 
      isAttempted: false, 
      isMarkedReview: false 
    });
  };

  const markForReview = () => {
    saveResponse(q.id, { 
      ...r,
      isMarkedReview: !r.isMarkedReview 
    });
  };

  const handleSubmit = async () => {
    await submitExam();
    navigate('/dashboard');
  };

  return (
    <div className="h-screen flex flex-col bg-bgBase overflow-hidden">
      {/* Header */}
      <header className="bg-navy text-white px-6 py-4 flex items-center justify-between shrink-0 shadow-lg border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-saffron flex items-center justify-center">
            <span className="font-heading font-bold text-xs">NTA</span>
          </div>
          <h1 className="font-heading text-xl font-bold tracking-wide">JEE Main 2025</h1>
        </div>
        <div className="text-blue-200 font-medium">Session 1 — Paper 1 (B.E./B.Tech)</div>
        <button onClick={() => setShowSubmitModal(true)} className="bg-danger/20 hover:bg-danger border border-danger text-white px-6 py-2 rounded-lg font-heading font-bold text-sm transition shadow-sm">
          Submit Exam
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar: Palette + Timer */}
        <div className="w-80 bg-white border-r border-gray-200 p-6 flex flex-col gap-6 shrink-0 overflow-y-auto">
          <div className="text-center">
            <p className="text-navy font-heading font-medium text-sm mb-2 uppercase tracking-widest">Time Remaining</p>
            <Timer onExpire={handleSubmit} />
          </div>
          <QuestionPalette />
        </div>

        {/* Content: Question Display */}
        <div className="flex-1 p-8 overflow-y-auto flex flex-col gap-6 bg-gray-50/30">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 flex-1 p-10 flex flex-col gap-8 relative">
            <div className="flex items-center justify-between mb-2">
              <span className="bg-navy/5 text-navy px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-navy/10">Question {currentIndex + 1}</span>
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                <span className="text-success">+4 Correct Marks</span>
                <span className="text-danger">-1 Incorret Marks</span>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-gray-800 text-lg font-medium leading-relaxed mb-10 whitespace-pre-wrap">{q.questionText}</p>
              
              {q.questionType === 'MCQ' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {q.options.map(opt => (
                    <label key={opt.label} className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition transform active:scale-[0.98] 
                      ${r.selectedOption === opt.label 
                        ? 'bg-blue-50 border-navy ring-1 ring-navy ring-offset-2' 
                        : 'bg-white border-gray-100 hover:border-gray-300 hover:bg-gray-50'}`}>
                      <input 
                        type="radio" 
                        name="opt" 
                        value={opt.label} 
                        checked={r.selectedOption === opt.label}
                        onChange={() => handleOptionChange(opt.label)}
                        className="w-5 h-5 accent-navy" 
                      />
                      <span className="text-navy font-bold">{opt.label}.</span>
                      <span className="text-gray-700 font-medium">{opt.text}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="max-w-md">
                   <label className="block text-sm font-bold text-navy mb-3 uppercase tracking-widest">Numerical Answer:</label>
                   <input 
                     type="number" 
                     step="any"
                     value={r.numericalAnswer ?? ''}
                     onChange={(e) => saveResponse(q.id, { numericalAnswer: parseFloat(e.target.value), isAttempted: !!e.target.value, isMarkedReview: r.isMarkedReview })}
                     placeholder="Enter numerical value"
                     className="w-full bg-blue-50/50 border-2 border-navy/20 rounded-xl p-5 text-xl font-bold focus:border-navy focus:outline-none focus:ring-4 focus:ring-navy/5 transition appearance-none"
                   />
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between pt-8 border-t border-gray-100 mt-auto shrink-0">
               <div className="flex gap-4">
                  <button onClick={markForReview} className={`px-6 py-3 rounded-xl font-bold text-sm transition border-2 
                    ${r.isMarkedReview ? 'bg-purple-600 text-white border-purple-600 shadow-md' : 'text-purple-600 border-purple-600/30 hover:bg-purple-50'}`}>
                    {r.isMarkedReview ? 'Unmark Review' : 'Mark for Review'}
                  </button>
                  <button onClick={clearResponse} className="px-6 py-3 rounded-xl font-bold text-sm text-gray-500 border-2 border-gray-200 hover:bg-gray-50 transition">
                    Clear Response
                  </button>
               </div>
               <div className="flex gap-4">
                  <button 
                    disabled={currentIndex === 0} 
                    onClick={() => setCurrentIndex(currentIndex - 1)}
                    className="px-8 py-3 rounded-xl font-bold text-sm text-navy border-2 border-navy hover:bg-navy hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-navy transition shadow-sm"
                  >
                    ← Previous
                  </button>
                  <button 
                    onClick={() => {
                       if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
                       else setShowSubmitModal(true);
                    }}
                    className="px-8 py-3 rounded-xl font-bold text-sm text-white bg-navy hover:opacity-90 transition shadow-md"
                  >
                    {currentIndex === questions.length - 1 ? 'Finish Exam' : 'Save & Next →'}
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-navy/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-10 max-w-lg w-full shadow-2xl transform scale-110">
            <h2 className="font-heading text-3xl font-bold text-navy mb-3">Final Submission</h2>
            <p className="text-gray-600 font-medium mb-1">Are you sure you want to end the exam?</p>
            <div className="bg-red-50 border border-red-100 rounded-2xl p-4 my-6">
               <p className="text-danger font-bold text-sm">⚠️ Once submitted, you cannot change your answers.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={handleSubmit} 
                className="flex-1 bg-navy text-white py-4 rounded-2xl font-heading font-bold text-lg hover:opacity-90 transition shadow-lg"
              >
                Yes, Submit Exam
              </button>
              <button 
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-heading font-bold text-lg hover:bg-gray-200 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExamInterface() {
  const { regId } = useParams();
  return (
    <ExamProvider regId={regId}>
      <ExamBody />
    </ExamProvider>
  );
}
