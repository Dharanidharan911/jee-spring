import { useExam } from '../context/ExamContext';

export default function Timer({ onExpire }) {
  const { timeLeft } = useExam();

  const hours   = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const format = (num) => String(num).padStart(2, '0');

  return (
    <div className={`text-4xl font-heading font-bold p-4 rounded-xl shadow-lg border-2 
      ${timeLeft < 300 ? 'bg-red-50 text-danger border-danger animate-pulse' : 'bg-navy text-white border-navy'}`}>
      {format(hours)}:{format(minutes)}:{format(seconds)}
    </div>
  );
}
