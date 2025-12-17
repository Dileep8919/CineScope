import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ 
  message = 'Something went wrong', 
  onRetry,
  showRetry = true 
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="bg-cinema-dark rounded-full p-6 mb-4">
        <AlertCircle className="w-16 h-16 text-cinema-red" />
      </div>
      
      <h3 className="text-2xl font-semibold text-white mb-2">
        Oops! Something went wrong
      </h3>
      
      <p className="text-gray-400 text-center max-w-md mb-6">
        {message}
      </p>

      {showRetry && onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center space-x-2 bg-cinema-gold text-cinema-dark px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Try Again</span>
        </button>
      )}

      <div className="mt-8 p-4 bg-cinema-darker rounded-lg border border-cinema-gold/20 max-w-md">
        <p className="text-sm text-gray-500 text-center">
          <strong>Note:</strong> If you're seeing this error, make sure Sanity CMS is properly configured. 
          Check the <code className="text-cinema-gold">README.md</code> for setup instructions.
        </p>
      </div>
    </div>
  );
};

export default ErrorMessage;

