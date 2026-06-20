import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as taskService from '../services/taskService';

export const useTasks = (statusFilter) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getTasks(statusFilter);
      setTasks(data);
    } catch (err) {
      const message = err?.response?.data?.message || 'Failed to load tasks';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const updateTaskStatus = async (id, status) => {
    try {
      const updated = await taskService.updateTask(id, { status });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      toast.success('Task updated successfully');
    } catch (err) {
      const message = err?.response?.data?.message || 'Failed to update task';
      toast.error(message);
    }
  };

  const removeTask = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Task deleted successfully');
    } catch (err) {
      const message = err?.response?.data?.message || 'Failed to delete task';
      toast.error(message);
    }
  };

  return { tasks, loading, error, fetchTasks, updateTaskStatus, removeTask };
};
