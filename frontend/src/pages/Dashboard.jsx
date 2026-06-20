import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import TaskTable from '../components/TaskTable.jsx';
import FilterDropdown from '../components/FilterDropdown.jsx';
import { useTasks } from '../hooks/useTasks.js';

const Dashboard = () => {
  const [statusFilter, setStatusFilter] = useState('All');
  const { tasks, loading, updateTaskStatus, removeTask } = useTasks(statusFilter);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      pending: tasks.filter((t) => t.status === 'Pending').length,
      inProgress: tasks.filter((t) => t.status === 'In Progress').length,
      completed: tasks.filter((t) => t.status === 'Completed').length
    };
  }, [tasks]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      removeTask(id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage and track all your project tasks in one place.
          </p>
        </div>
        <Link to="/add-task" className="btn-primary whitespace-nowrap">
          + Add Task
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Total</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Pending</p>
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.pending}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">In Progress</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.inProgress}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Completed</p>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.completed}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <FilterDropdown value={statusFilter} onChange={setStatusFilter} />
      </div>

      <TaskTable
        tasks={tasks}
        loading={loading}
        onUpdateStatus={updateTaskStatus}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Dashboard;
