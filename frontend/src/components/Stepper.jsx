import React from 'react';

/**
 * @param {number} activeStep - 0 to 3
 * @param {Array<{label: string, sub: string}>} steps
 */
export default function Stepper({ activeStep, steps }) {
  return (
    <div className="flex items-center justify-between w-full max-w-4xl mx-auto mb-16 relative">
      {/* Connector Line */}
      <div className="absolute top-5 left-0 w-full h-[2px] bg-gray-200 -z-10 mx-auto">
        <div 
          className="h-full bg-success transition-all duration-700 ease-in-out" 
          style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
        />
      </div>

      {steps.map((step, idx) => {
        const isCompleted = idx < activeStep;
        const isActive = idx === activeStep;

        return (
          <div key={idx} className="flex flex-col items-center group">
            <div 
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 border-2 
              ${isCompleted ? 'bg-success border-success text-white' : 
                isActive ? 'bg-white border-navy text-navy shadow-xl scale-110' : 
                'bg-white border-gray-200 text-gray-400'}`}
            >
              {isCompleted ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <span className="font-heading font-black text-sm">{idx + 1}</span>
              )}
            </div>
            
            <div className="mt-4 text-center">
              <p className={`text-[10px] font-black uppercase tracking-widest mb-1 transition-colors
                ${isActive ? 'text-navy' : 'text-gray-400'}`}>
                {step.label}
              </p>
              <p className="text-[9px] font-bold text-gray-300 uppercase italic leading-tight max-w-[80px]">
                {step.sub}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
