
// hooks/useGuestSession.ts
'use client';

import { useEffect, useState } from 'react';

export function useGuestSession() {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // Get or create session ID
    let storedSessionId = localStorage.getItem('guest_session_id');
    
    if (!storedSessionId) {
      storedSessionId = 'guest_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('guest_session_id', storedSessionId);
    }
    
    setSessionId(storedSessionId);
  }, []);

  return sessionId;
}