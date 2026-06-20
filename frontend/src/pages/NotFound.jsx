import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="max-w-2xl mx-auto px-4 py-24 text-center">
    <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
    <p className="text-gray-500 dark:text-gray-400 mb-6">Page not found</p>
    <Link to="/" className="btn-primary">
      Back to Dashboard
    </Link>
  </div>
);

export default NotFound;
