import React from 'react';
import { Link } from 'react-router-dom';

const EmptyState = ({ message = 'No tasks found', showCta = true }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-16 w-16 text-gray-300 dark:text-gray-600 mb-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 9h18M9 3v4" />
      </svg>
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">{message}</h3>
      <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
        Get started by creating your first task.
      </p>
      {showCta && (
        <Link to="/add-task" className="btn-primary mt-4">
          + Add Task
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
