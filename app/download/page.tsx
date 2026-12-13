'use client';

import { useEffect } from 'react';

const ANDROID_URL =
  'https://play.google.com/store/apps/details?id=com.glamgo.app&pcampaignid=web_share';

const APPLE_URL =
  'https://apps.apple.com/in/app/glamgo-salon-booking-ai/id6822557083';

export default function DownloadPage() {
  useEffect(() => {
    const ua = navigator.userAgent || '';
    const isIPad =
      navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;

    if (/android/i.test(ua)) {
      window.location.replace(ANDROID_URL);
    } else if (/iPhone|iPad|iPod/i.test(ua) || isIPad) {
      window.location.replace(APPLE_URL);
    }
  }, []);

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px',
      textAlign: 'center',
      background: '#faf7f0',
      color: '#29251f'
    }}>
      <h1>Welcome to Glamgo</h1>
      <p>Download Glamgo Salon Booking App</p>

      <a href={ANDROID_URL}
        style={{ padding: '14px 24px', margin: '10px',
          background: '#222', color: 'white',
          borderRadius: '10px', textDecoration: 'none' }}>
        Download for Android
      </a>

      <a href={APPLE_URL}
        style={{ padding: '14px 24px', margin: '10px',
          background: '#222', color: 'white',
          borderRadius: '10px', textDecoration: 'none' }}>
        Download for iPhone
      </a>
    </main>
  );
}
