'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { useRouter, useParams } from 'next/navigation';
import { taskAPI } from '@/lib/api';
import { TaskCard } from '@/components/TaskCard';
import { TaskForm } from '@/components/TaskForm';
import { Button } from '@/components/Button';
import { Sidebar } from '@/components/Sidebar';

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  due_date: string;
  priority: string;
  created_at: string;
  updated_at: string;
  user_id: number;
}

export default function TaskDetailPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { id } = useParams();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);

  // Check authentication
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch task details
  useEffect(() => {
    if (!user || !id) return;

    const fetchTask = async () => {
      try {
        const response = await taskAPI.getTask(Number(id));
        setTask(response.data);
      } catch (err) {
        setError('Failed to load task');
        console.error('Error fetching task:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [user, id]);

  const handleDelete = async () => {
    if (!task) return;

    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(task.id);
        router.push('/dashboard');
      } catch (err) {
        setError('Failed to delete task');
        console.error('Error deleting task:', err);
      }
    }
  };

  const handleToggleComplete = async () => {
    if (!task) return;

    try {
      const response = await taskAPI.updateTaskCompletion(task.id, !task.completed);
      setTask(response.data);
    } catch (err) {
      setError('Failed to update task');
      console.error('Error updating task:', err);
    }
  };

  const handleSaveTask = async (taskData: any) => {
    if (!task) return;

    try {
      const response = await taskAPI.updateTask(task.id, taskData);
      setTask(response.data);
      setShowEditForm(false);
    } catch (err) {
      setError('Failed to update task');
      console.error('Error saving task:', err);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Redirect handled by useEffect
  }

  if (error && !task) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="text-center">
          <p className="text-red-400">{error}</p>
          <Button
            variant="primary"
            onClick={() => router.push('/dashboard')}
            className="mt-4"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold">Task Details</h1>
              <p className="text-gray-400 mt-1">
                {user.email} &raquo; Task #{task?.id}
              </p>
            </div>
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="px-4 py-2"
            >
              Back to Dashboard
            </Button>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-900/50 text-red-200 rounded-lg border border-red-700">
              {error}
            </div>
          )}

          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-700">
            {showEditForm ? (
              <TaskForm
                task={task}
                onSave={handleSaveTask}
                onCancel={() => setShowEditForm(false)}
              />
            ) : task ? (
              <div className="space-y-8">
                <TaskCard
                  task={task}
                  onEdit={() => setShowEditForm(true)}
                  onDelete={handleDelete}
                  onToggleComplete={() => handleToggleComplete()}
                />

                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-700 pt-6">
                  <Button
                    variant="primary"
                    onClick={() => setShowEditForm(true)}
                  >
                    Edit Task
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={handleToggleComplete}
                  >
                    {task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
                  </Button>
                  <Button
                    variant="danger"
                    onClick={handleDelete}
                  >
                    Delete Task
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => router.push('/dashboard')}
                  >
                    Back to Dashboard
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="mt-2 text-lg font-medium text-gray-300">Task not found</h3>
                <p className="mt-1 text-gray-500">The requested task could not be found.</p>
                <Button
                  variant="primary"
                  onClick={() => router.push('/dashboard')}
                  className="mt-4"
                >
                  Go to Dashboard
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}