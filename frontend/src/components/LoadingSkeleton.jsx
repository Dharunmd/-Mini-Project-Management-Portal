import React from 'react';

const SkeletonRow = () => (
  <tr className="border-b border-gray-100 dark:border-gray-700">
    <td className="px-4 py-4">
      <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
    </td>
    <td className="px-4 py-4">
      <div className="h-4 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
    </td>
    <td className="px-4 py-4">
      <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
    </td>
    <td className="px-4 py-4">
      <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
    </td>
    <td className="px-4 py-4">
      <div className="h-8 w-28 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
    </td>
  </tr>
);

const LoadingSkeleton = ({ rows = 5 }) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, idx) => (
        <SkeletonRow key={idx} />
      ))}
    </>
  );
};

export default LoadingSkeleton;
