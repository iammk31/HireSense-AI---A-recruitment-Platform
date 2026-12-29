import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';
import API_CONFIG from '../constants/apiConfig.js';
import { tokenStorage } from '../api/axiosClient.js';
import { useAuth } from './AuthContext.jsx';
import { useToast } from './ToastContext.jsx';

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const token = tokenStorage.getAccessToken();
    if (!isAuthenticated || !user?.companyId || !token) {
      return undefined;
    }

    const client = io(API_CONFIG.SOCKET_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
    });

    client.on('notification:new', (notif) => {
      showToast({ title: notif.title, message: notif.message, type: 'info' });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    });

    client.on('resume:completed', (payload) => {
      queryClient.invalidateQueries({ queryKey: ['job-matches', payload.jobId] });
      queryClient.invalidateQueries({ queryKey: ['job-processing', payload.jobId] });
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
    });

    client.on('interview:evaluated', () => {
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
    });

    setSocket(client);
    return () => {
      client.disconnect();
      setSocket(null);
    };
  }, [isAuthenticated, user?.companyId, queryClient, showToast]);

  return <SocketContext.Provider value={{ socket }}>{children}</SocketContext.Provider>;
}

export function useSocket() {
  return useContext(SocketContext);
}
