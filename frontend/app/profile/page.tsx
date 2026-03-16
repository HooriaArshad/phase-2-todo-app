'use client';

import { useState, use, useRef, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { setProfilePicture as saveProfilePicture, getProfilePicture } from '@/lib/storage-utils';

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load saved profile picture from localStorage on component mount
  useEffect(() => {
    const savedPicture = getProfilePicture();
    if (savedPicture) {
      setProfilePicture(savedPicture);
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const imageData = event.target.result as string;
          setProfilePicture(imageData);
          // Save to localStorage to persist across sessions
          saveProfilePicture(imageData);
          // Here you would typically upload to a server
          console.log('Uploading image:', file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const removeProfilePicture = () => {
    setProfilePicture(null);
    saveProfilePicture(null);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 data-[theme=white]:bg-white data-[theme=maroon]:bg-gradient-to-br data-[theme=maroon]:from-red-900/30 data-[theme=maroon]:to-red-800/30">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 data-[theme=maroon]:border-red-500"></div>
      </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="flex h-screen bg-white text-gray-900">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 bg-white">
        <div className="max-w-4xl mx-auto bg-white">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              WELCOME TO TODO APP & AI CHATBOT BY HOOR ARSHAD
            </h1>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-red-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <div className="bg-white rounded-xl p-6 text-center border border-red-200 shadow-sm">
                  <div className="relative w-24 h-24 mx-auto rounded-full bg-red-600 flex items-center justify-center mb-4 overflow-hidden border-2 border-red-500">
                    {profilePicture ? (
                      <img
                        src={profilePicture}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl font-bold text-white">
                        {user.email.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="absolute bottom-0 right-0 flex gap-1">
                      <button
                        onClick={triggerFileSelect}
                        className="bg-red-700 rounded-full p-1 border-2 border-red-800 hover:bg-red-800 transition-colors"
                        title="Change profile picture"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                        </svg>
                      </button>
                      {profilePicture && (
                        <button
                          onClick={removeProfilePicture}
                          className="bg-red-600 rounded-full p-1 border-2 border-red-800 hover:bg-red-700 transition-colors"
                          title="Remove profile picture"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      )}
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">HOOR ARSHAD</h3>
                  <p className="text-gray-600 text-sm mt-1">Member since {new Date(user.created_at).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="space-y-6">
                  <div className="p-4 rounded-lg bg-gray-50 border border-red-200">
                    <h3 className="text-lg font-medium text-gray-800 mb-4">Account Information</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={user.email}
                          disabled
                          className="w-full px-4 py-2 bg-white border border-red-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        />
                        <p className="mt-1 text-xs text-gray-500">Email cannot be changed</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 border border-red-200">
                    <h3 className="text-lg font-medium text-gray-800 mb-4">Security</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Change Password</label>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <input
                            type="password"
                            placeholder="Current password"
                            className="flex-1 px-4 py-2 bg-white border border-red-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                          <input
                            type="password"
                            placeholder="New password"
                            className="flex-1 px-4 py-2 bg-white border border-red-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                          <input
                            type="password"
                            placeholder="Confirm new"
                            className="flex-1 px-4 py-2 bg-white border border-red-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                        </div>
                        <button className="mt-3 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium text-white">
                          Update Password
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}