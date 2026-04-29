import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';

interface VideoNotification {
  videoId: string;
  userId: string;
  status: 'completed' | 'failed';
  videoUrl?: string;
  errorMessage?: string;
  tokensUsed?: number;
}

interface UseVideoNotificationsOptions {
  userId: string | null;
  onVideoCompleted?: (notification: VideoNotification) => void;
  onVideoFailed?: (notification: VideoNotification) => void;
  enabled?: boolean;
}

/**
 * React hook for listening to real-time video generation notifications via WebSocket
 * 
 * @example
 * ```tsx
 * const { user } = useAuth();
 * 
 * useVideoNotifications({
 *   userId: user?.id || null,
 *   onVideoCompleted: (notification) => {
 *     toast.success(`Video ${notification.videoId} is ready!`);
 *     // Refresh video list or navigate to video
 *   },
 *   onVideoFailed: (notification) => {
 *     toast.error(`Video failed: ${notification.errorMessage}`);
 *   },
 * });
 * ```
 */
export function useVideoNotifications(options: UseVideoNotificationsOptions) {
  const { userId, onVideoCompleted, onVideoFailed, enabled = true } = options;
  
  const socketRef = useRef<Socket | null>(null);
  const onCompletedRef = useRef(onVideoCompleted);
  const onFailedRef = useRef(onVideoFailed);

  // Update callback refs
  useEffect(() => {
    onCompletedRef.current = onVideoCompleted;
  }, [onVideoCompleted]);

  useEffect(() => {
    onFailedRef.current = onVideoFailed;
  }, [onVideoFailed]);

  const connect = useCallback(() => {
    if (!userId || !enabled) return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
    const wsUrl = apiUrl.replace('/api', '');

    console.log('[VideoNotifications] Connecting to WebSocket:', wsUrl);

    const socket = io(`${wsUrl}/video-notifications`, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('[VideoNotifications] Connected, subscribing for user:', userId);
      socket.emit('subscribe', { userId });
    });

    socket.on('disconnect', (reason) => {
      console.log('[VideoNotifications] Disconnected:', reason);
    });

    socket.on('connect_error', (error) => {
      console.error('[VideoNotifications] Connection error:', error);
    });

    socket.on('video:completed', (notification: VideoNotification) => {
      console.log('[VideoNotifications] Video completed:', notification);
      if (onCompletedRef.current) {
        onCompletedRef.current(notification);
      }
    });

    socket.on('video:failed', (notification: VideoNotification) => {
      console.log('[VideoNotifications] Video failed:', notification);
      if (onFailedRef.current) {
        onFailedRef.current(notification);
      }
    });

    return () => {
      if (socket.connected) {
        console.log('[VideoNotifications] Disconnecting');
        socket.emit('unsubscribe', { userId });
        socket.disconnect();
      }
    };
  }, [userId, enabled]);

  useEffect(() => {
    const cleanup = connect();
    return () => {
      if (cleanup) cleanup();
    };
  }, [connect]);

  return {
    connected: socketRef.current?.connected || false,
    socket: socketRef.current,
  };
}
