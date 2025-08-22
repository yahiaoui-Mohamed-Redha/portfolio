'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    Pusher: any;
  }
}

export default function PusherClient() {
  useEffect(() => {
    // Enable pusher logging - don't include this in production
    if (typeof window !== 'undefined' && window.Pusher) {
      window.Pusher.logToConsole = true;

      var pusher = new window.Pusher('0bfcb0385af50e967f43', {
        cluster: 'eu'
      });

      var channel = pusher.subscribe('my-channel');
      channel.bind('my-event', function(data: any) {
        alert(JSON.stringify(data));
      });

      // Cleanup function
      return () => {
        channel.unbind('my-event');
        pusher.unsubscribe('my-channel');
      };
    }
  }, []);

  return null; // This component doesn't render anything
} 