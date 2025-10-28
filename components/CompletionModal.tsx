
import React from 'react';

interface CompletionModalProps {
  totalTime: number;
  onReset: () => void;
}

const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" /></svg>
);

export const CompletionModal: React.FC<CompletionModalProps> = ({ totalTime, onReset }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-navy-dark rounded-xl shadow-2xl p-8 max-w-sm w-full text-center transform transition-all animate-fade-in-up">
        <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-navy-deep dark:text-white mb-2">Exam Complete!</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          You have successfully completed the exam simulation.
        </p>
        <div className="bg-navy-light dark:bg-navy-deep/50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Time</p>
          <p className="text-3xl font-bold text-accent-main dark:text-accent-light">{totalTime} minutes</p>
        </div>
        <button
          onClick={onReset}
          className="w-full py-3 px-4 bg-accent-main dark:bg-accent-light text-white dark:text-navy-deep font-bold rounded-lg hover:opacity-90 transition-opacity"
        >
          Start a New Session
        </button>
      </div>
       <style>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
