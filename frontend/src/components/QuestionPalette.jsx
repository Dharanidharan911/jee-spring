import { useExam } from '../context/ExamContext';

export default function QuestionPalette() {
  const { questions, responses, currentIndex, setCurrentIndex } = useExam();

  const getStatusColor = (i) => {
    const qId = questions[i].id;
    const res = responses[qId];

    if (res?.isAttempted)     return res?.isMarkedReview ? 'bg-purple-600' : 'bg-success';
    if (res?.isMarkedReview) return 'bg-purple-600';
    if (i < currentIndex)    return 'bg-danger';
    return 'bg-gray-200 text-gray-700';
  };

  return (
    <div className="p-4 bg-white border border-gray-200 rounded-xl shadow">
      <h3 className="font-heading font-bold text-navy mb-4 border-b pb-2">Question Palette</h3>
      <div className="grid grid-cols-5 gap-2 mb-6">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-9 h-9 rounded font-semibold text-xs transition transform hover:scale-105
              ${getStatusColor(i)} 
              ${currentIndex === i ? 'ring-4 ring-saffron ring-offset-2' : ''}
              ${(i < currentIndex || responses[questions[i].id]?.isAttempted) ? 'text-white' : 'text-gray-500'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="space-y-2 text-xs">
        {[
          ['bg-success', 'Answered'],
          ['bg-danger', 'Not Answered'],
          ['bg-purple-600', 'Marked for Review'],
          ['bg-gray-200', 'Not Visited'],
        ].map(([color, label]) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded ${color}`}></div>
            <span className="text-gray-600 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
