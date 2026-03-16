'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { taskAPI } from '@/lib/api';
import { TaskCard } from '@/components/TaskCard';
import { TaskForm } from '@/components/TaskForm';
import { FilterDropdown } from '@/components/FilterDropdown';
import { SortDropdown } from '@/components/SortDropdown';
import { Sidebar } from '@/components/Sidebar';
import { getProfilePicture } from '@/lib/storage-utils';

// Define TypeScript interfaces
interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  due_date: string;
  priority?: string;
  created_at: string;
  updated_at: string;
  user_id: number;
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sort, setSort] = useState<string>('created');
  const [profilePicture, setProfilePicture] = useState<string | null>(null);

  // Check authentication
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch tasks with filters
  useEffect(() => {
    if (!user) return;

    const fetchTasks = async () => {
      try {
        const response = await taskAPI.getTasks(statusFilter, sort);
        setTasks(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error('Error fetching tasks:', error);
        if (axios.isAxiosError(error)) {
          console.error('Axios error details:', error.response?.data);
        }
        setTasks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [user, statusFilter, sort]);

  const handleAddTask = () => {
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await taskAPI.deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleToggleComplete = async (taskId: number, completed: boolean) => {
    try {
      const response = await taskAPI.updateTaskCompletion(taskId, !completed);

      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, ...response.data } : task
      ));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleSaveTask = async (taskData: any) => {
    try {
      // Process file attachment if present
      if (taskData.attachedFile) {
        // Here you would typically upload the file to a storage service
        // For now, we'll just store the file name
        taskData.fileName = taskData.fileName;
        // Remove the file object before sending to API
        delete taskData.attachedFile;
      }

      if (editingTask) {
        // Update existing task
        const response = await taskAPI.updateTask(editingTask.id, taskData);
        setTasks(tasks.map(task =>
          task.id === editingTask.id ? response.data : task
        ));
      } else {
        // Create new task
        const response = await taskAPI.createTask(taskData);
        setTasks([response.data, ...tasks]);
      }
      setShowTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 data-[theme=maroon]:bg-gradient-to-br data-[theme=maroon]:from-red-900/50 data-[theme=maroon]:to-red-800/50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 data-[theme=maroon]:border-red-400"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Redirect handled by useEffect
  }

  return (
    <div className="flex h-screen bg-white text-gray-900 data-[theme=maroon]:bg-white data-[theme=maroon]:text-gray-900">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                {/* Profile picture display - shows uploaded image or initials */}
                {(() => {
                  const savedPicture = getProfilePicture();
                  return savedPicture ? (
                    <img
                      src={savedPicture}
                      alt="Profile"
                      className="w-12 h-12 rounded-full object-cover border-2 border-red-500"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                      {user.email.charAt(0).toUpperCase()}
                    </div>
                  );
                })()}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  WELCOME TO TODO APP & AI CHATBOT BY HOOR ARSHAD
                </h1>
              </div>
            </div>
            <button
              onClick={handleAddTask}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-medium text-white transition-all duration-300 transform hover:scale-105"
            >
              Add Task
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-red-200">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <FilterDropdown statusFilter={statusFilter} setStatusFilter={setStatusFilter} />
              <SortDropdown sort={sort} setSort={setSort} />
            </div>

            {showTaskForm ? (
              <TaskForm
                task={editingTask}
                onSave={handleSaveTask}
                onCancel={() => setShowTaskForm(false)}
              />
            ) : (
              <div className="space-y-4">
                {tasks.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-gray-500 mb-4">
                      <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <h3 className="mt-2 text-lg font-medium text-gray-700">No tasks</h3>
                    <p className="mt-1 text-gray-500">Get started by creating a new task.</p>
                    <button
                      onClick={handleAddTask}
                      className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium text-white"
                    >
                      Create your first task
                    </button>
                  </div>
                ) : (
                  tasks
                    .sort((a, b) => {
                      if (sort === 'status') {
                        // Sort by completed status: incomplete tasks first, then completed tasks
                        if (a.completed === b.completed) {
                          return 0;
                        }
                        return a.completed ? 1 : -1;
                      }
                      return 0;
                    })
                    .map(task => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={handleEditTask}
                        onDelete={handleDeleteTask}
                        onToggleComplete={handleToggleComplete}
                      />
                    ))
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}