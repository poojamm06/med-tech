// ═══════════════════════════════════════════════════════
// JITSI MEET COMPONENT — Embeds a live Jitsi video room
// ═══════════════════════════════════════════════════════

import { useEffect, useRef } from 'react';

interface JitsiMeetProps {
  roomName: string;           // Unique room id (from Supabase jitsi_room column)
  displayName: string;        // Current user's display name
  onReadyToClose?: () => void; // Called when user leaves the meeting
}

// Tell TypeScript about the global JitsiMeetExternalAPI
declare global {
  interface Window {
    JitsiMeetExternalAPI: any;
  }
}

export default function JitsiMeet({ roomName, displayName, onReadyToClose }: JitsiMeetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<any>(null);

  useEffect(() => {
    let isUnmounted = false;

    // Dynamically load Jitsi External API script once
    const loadScript = (): Promise<void> =>
      new Promise((resolve, reject) => {
        if (window.JitsiMeetExternalAPI) { resolve(); return; }
        const script = document.createElement('script');
        script.src = 'https://besprechung.net/external_api.js';
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Jitsi script'));
        document.head.appendChild(script);
      });

    loadScript().then(() => {
      if (isUnmounted) return;
      if (!containerRef.current || apiRef.current) return;

      // Ensure we clear out any previous iframe nodes to avoid duplicates
      containerRef.current.innerHTML = '';

      apiRef.current = new window.JitsiMeetExternalAPI('besprechung.net', {
        roomName,                      // Unique room shared between patient & doctor
        width: '100%',
        height: '100%',
        parentNode: containerRef.current,
        userInfo: { displayName },
        configOverwrite: {
          startWithAudioMuted: false,
          startWithVideoMuted: false,
          prejoinPageEnabled: false,   // Skip the pre-join "Your name" screen
          disableDeepLinking: true,
          enableWelcomePage: false,
          toolbarButtons: [
            'microphone', 'camera', 'desktop', 'chat',
            'raisehand', 'tileview', 'hangup',
          ],
        },
        interfaceConfigOverwrite: {
          SHOW_JITSI_WATERMARK: false,
          SHOW_WATERMARK_FOR_GUESTS: false,
          TOOLBAR_ALWAYS_VISIBLE: true,
          DEFAULT_BACKGROUND: '#001f51',
          MOBILE_APP_PROMO: false,
        },
      });

      // Explicitly set permission attributes on the generated iframe to ensure browser camera/mic work
      setTimeout(() => {
        if (isUnmounted) return;
        if (containerRef.current) {
          const iframe = containerRef.current.querySelector('iframe');
          if (iframe) {
            iframe.setAttribute('allow', 'camera *; microphone *; display-capture *; autoplay *; clipboard-write *');
            iframe.setAttribute('allowFullScreen', 'true');
          }
        }
      }, 500);

      // Fire callback when user leaves/ends the call
      apiRef.current.on('readyToClose', () => {
        onReadyToClose?.();
      });
    }).catch(console.error);

    return () => {
      isUnmounted = true;
      if (apiRef.current) {
        apiRef.current.dispose();
        apiRef.current = null;
      }
    };
  }, [roomName, displayName]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full rounded-2xl overflow-hidden bg-gray-950"
      style={{ minHeight: '480px' }}
    />
  );
}
