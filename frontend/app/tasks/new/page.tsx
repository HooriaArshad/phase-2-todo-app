'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { taskAPI } from '@/lib/api';
import { TaskForm } from '@/components/TaskForm';
import { Button } from '@/components/Button';
import { Sidebar } from '@/components/Sidebar';

export default function NewTaskPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Check authentication
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const handleSaveTask = async (taskData: any) => {
    setIsSaving(true);
    setError(null);

    try {
      const response = await taskAPI.createTask(taskData);
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError('Failed to create task');
      console.error('Error creating task:', err);
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    router.push('/dashboard');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Redirect handled by useEffect
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Create New Task</h1>
            <p className="text-gray-400 mt-1">
              {user.email} &raquo; Create Task
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-900/50 text-red-200 rounded-lg border border-red-700">
              {error}
            </div>
          )}

          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-700">
            <TaskForm
              task={null}
              onSave={handleSaveTask}
              onCancel={handleCancel}
            />

            <div className="mt-6 flex flex-wrap gap-3 justify-end">
              <Button
                variant="ghost"
                onClick={handleCancel}
                disabled={isSaving}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}