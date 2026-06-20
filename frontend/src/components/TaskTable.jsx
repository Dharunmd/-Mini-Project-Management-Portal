import React from 'react';
import StatusBadge from './StatusBadge.jsx';
import LoadingSkeleton from './LoadingSkeleton.jsx';
import EmptyState from './EmptyState.jsx';
import { formatDate, STATUS_OPTIONS } from '../utils/statusUtils';

const TaskTable = ({ tasks, loading, onUpdateStatus, onDelete }) => {
  if (!loading && tasks.length === 0) {
    return (
      <div className="card">
        <EmptyState message="No tasks found" />
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900/40">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Title
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Description
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Created
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {loading ? (
              <LoadingSkeleton rows={5} />
            ) : (
              tasks.map((task) => (
                <tr
                  key={task._id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors"
                >
                  <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-gray-100 max-w-[200px] truncate">
                    {task.title}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400 max-w-[320px] truncate">
                    {task.description}
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {formatDate(task.createdAt)}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        value={task.status}
                        onChange={(e) => onUpdateStatus(task._id, e.target.value)}
                        className="input-field py-1 text-xs max-w-[9rem]"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {task.status !== 'Completed' && (
                        <button
                          onClick={() => onUpdateStatus(task._id, 'Completed')}
                          className="btn-success py-1 px-2 text-xs"
                        >
                          Complete
                        </button>
                      )}
                      <button
                        onClick={() => onDelete(task._id)}
                        className="btn-danger py-1 px-2 text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskTable;
