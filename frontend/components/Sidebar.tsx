'use client';

import { useAuth } from '@/lib/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getProfilePicture } from '@/lib/storage-utils';

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    logout();
    router.push('/login');
  };

  return (
    <aside className="w-64 bg-white border-r border-red-200 p-6 hidden md:block flex-shrink-0">
      <div className="flex flex-col h-full">
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-red-800">
            TODO APP
          </h1>
        </div>

        <nav className="flex-1">
          <ul className="space-y-2">
            <li>
              <Link href="/dashboard" className="flex items-center px-4 py-3 text-gray-900 font-bold hover:bg-red-100 hover:text-red-700 rounded-lg transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/profile" className="flex items-center px-4 py-3 text-gray-900 font-bold hover:bg-red-100 hover:text-red-700 rounded-lg transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                Profile
              </Link>
            </li>
          </ul>
        </nav>

        {user && (
          <div className="mt-auto pt-6 border-t border-red-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                {/* Profile picture display - shows uploaded image or initials */}
                {(() => {
                  const savedPicture = getProfilePicture();
                  return savedPicture ? (
                    <img
                      src={savedPicture}
                      alt="Profile"
                      className="h-10 w-10 rounded-full object-cover border-2 border-red-500"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center">
                      <span className="text-sm font-medium text-white">
                        {user.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  );
                })()}
              </div>
              <div className="ml-3 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user.email}
                </p>
                <button
                  onClick={handleSignOut}
                  className="text-xs text-gray-600 hover:text-red-600 transition-colors"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};