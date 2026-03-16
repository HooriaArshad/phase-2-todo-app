// Utility functions to safely access browser storage APIs

export const getProfilePicture = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('profilePicture');
  }
  return null;
};

export const setProfilePicture = (imageData: string | null): void => {
  if (typeof window !== 'undefined') {
    if (imageData) {
      localStorage.setItem('profilePicture', imageData);
    } else {
      localStorage.removeItem('profilePicture');
    }
  }
};

export const isBrowser = (): boolean => {
  return typeof window !== 'undefined';
};