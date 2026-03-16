'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-red-800 to-red-600">
            Todo App
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            A modern, secure todo application with real-time task management
          </p>

          {user ? (
            <Link
              href="/dashboard"
              className="inline-block px-8 py-3 bg-red-700 hover:bg-red-800 rounded-lg text-lg font-medium text-white transition-all duration-300 transform hover:scale-105"
            >
              Go to Dashboard
            </Link>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="px-8 py-3 bg-red-700 hover:bg-red-800 rounded-lg text-lg font-medium text-white transition-all duration-300"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-8 py-3 bg-red-900 hover:bg-red-950 rounded-lg text-lg font-medium text-white transition-all duration-300"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}