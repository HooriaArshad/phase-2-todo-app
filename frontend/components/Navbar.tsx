'use client';

import { useAuth } from '@/lib/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import { getProfilePicture } from '@/lib/storage-utils';

export const Navbar = () => {
  const { logout, user } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="bg-white border-b border-red-200 p-4 shadow-sm">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/dashboard" className="text-xl font-bold text-red-800">
          Todo App
        </Link>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          {user && (
            <>
              <div className="flex items-center space-x-2">
                {/* Profile picture display - shows uploaded image or initials */}
                {(() => {
                  const savedPicture = getProfilePicture();
                  return savedPicture ? (
                    <img
                      src={savedPicture}
                      alt="Profile"
                      className="h-8 w-8 rounded-full object-cover border border-red-500"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-red-600 flex items-center justify-center">
                      <span className="text-xs font-medium text-white">
                        {user.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  );
                })()}
                <span className="text-gray-700 hidden md:inline">
                  {user.email}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium text-white transition-colors"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};