
'use client';

import { useEffect, useState } from 'react';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.glamgo.app';

export default function SalonLinkPage() {
  const [message, setMessage] = useState('Opening Glamgo...');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const salonId = params.get('id')?.trim();

    if (!salonId) {
      window.location.replace('/download/');
      return;
    }

    const referrer = encodeURIComponent(`salon_id=${salonId}`);

    const playStoreUrl =
      `${PLAY_STORE_URL}&referrer=${referrer}`;

    const intentUrl =
      `intent://theglamgo.com/salon?id=${encodeURIComponent(salonId)}` +
      `#Intent;scheme=https;package=com.glamgo.app;` +
      `S.browser_fallback_url=${encodeURIComponent(playStoreUrl)};end`;

    window.location.replace(intentUrl);
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#FDFBF7',
        color: '#333',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
        padding: '24px',
      }}
    >
      <div>
        <h1>Welcome to Glamgo</h1>
        <p>{message}</p>
      </div>
    </main>
  );
}
