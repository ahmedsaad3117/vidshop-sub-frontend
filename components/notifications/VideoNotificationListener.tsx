'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useVideoNotifications } from '@/hooks/useVideoNotifications';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface ToastNotification {
  id: string;
  message: string;
  type: 'success' | 'error';
}

/**
 * Global component that listens for video notifications and shows toasts
 * Add this to your root layout or dashboard layout
 * 
 * @example In layout.tsx:
 * ```tsx
 * <AuthProvider>
 *   <VideoNotificationListener />
 *   {children}
 * </AuthProvider>
 * ```
 */
export function VideoNotificationListener() {
  const { user } = useAuth();
  const router = useRouter();
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  useVideoNotifications({
    userId: user?.id || null,
    onVideoCompleted: (notification) => {
      console.log('✅ Video completed:', notification);
      
      // Show success toast
      const toast: ToastNotification = {
        id: notification.videoId,
        message: `Your video is ready! Used ${notification.tokensUsed} tokens.`,
        type: 'success',
      };
      setToasts(prev => [...prev, toast]);

      // Auto-remove toast after 5 seconds
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== toast.id));
      }, 5000);

      // Optional: Refresh the page or navigate to video
      // router.refresh();
    },
    onVideoFailed: (notification) => {
      console.error('❌ Video failed:', notification);
      
      // Show error toast
      const toast: ToastNotification = {
        id: notification.videoId,
        message: `Video generation failed: ${notification.errorMessage}`,
        type: 'error',
      };
      setToasts(prev => [...prev, toast]);

      // Auto-remove toast after 7 seconds
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== toast.id));
      }, 7000);
    },
    enabled: !!user,
  });

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`p-4 rounded-lg shadow-lg border animate-slide-in ${
            toast.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              {toast.type === 'success' ? (
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
