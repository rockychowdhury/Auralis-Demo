import { useEffect } from 'react';

const BASE = 'https://auralis-bay.vercel.app';
const HOST_ID = 'auralis-widget-host';

/**
 * Mirrors https://auralis-bay.vercel.app/widget.js
 * Mounted in React (not via <script>) so StrictMode remounts stay reliable.
 */
export default function AuralisWidget() {
  useEffect(() => {
    const apiKey = import.meta.env.VITE_AURALIS_API_KEY;
    if (!apiKey) return undefined;

    document.getElementById(HOST_ID)?.remove();

    const iframe = document.createElement('iframe');
    iframe.id = HOST_ID;
    iframe.title = 'Auralis customer support';
    iframe.allow = 'microphone; autoplay; clipboard-write';
    iframe.setAttribute('allowtransparency', 'true');
    iframe.setAttribute('scrolling', 'no');
    iframe.src = `${BASE}/embed?key=${encodeURIComponent(apiKey)}&embed=1&position=bottom-right`;

    iframe.style.cssText = [
      'position:fixed',
      'bottom:12px',
      'right:12px',
      'width:280px',
      'height:72px',
      'max-width:calc(100vw - 16px)',
      'max-height:calc(100vh - 16px)',
      'border:0',
      'background:transparent',
      'color-scheme:normal',
      'z-index:2147483000',
      'pointer-events:auto',
      'overflow:hidden',
    ].join(';');

    const applySize = (width, height, open) => {
      const maxW = Math.max(80, window.innerWidth - 16);
      const maxH = Math.max(56, window.innerHeight - 16);
      let w = Math.min(Math.max(Number(width) || 280, 80), maxW);
      let h = Math.min(Math.max(Number(height) || 72, 56), maxH);

      if (open) {
        w = Math.max(w, Math.min(400, maxW));
        h = Math.max(h, Math.min(580, maxH));
      }

      iframe.style.width = `${w}px`;
      iframe.style.height = `${h}px`;
    };

    const onMessage = (event) => {
      const data = event?.data;
      if (!data || data.source !== 'auralis-widget') return;
      if (data.type !== 'auralis-widget-resize') return;
      applySize(data.width, data.height, !!data.open);
    };

    window.addEventListener('message', onMessage);
    document.body.appendChild(iframe);

    return () => {
      window.removeEventListener('message', onMessage);
      iframe.remove();
    };
  }, []);

  return null;
}
