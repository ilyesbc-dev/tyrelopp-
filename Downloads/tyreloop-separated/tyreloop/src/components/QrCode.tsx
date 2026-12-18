import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    QRCode?: new (
      el: HTMLElement,
      opts: {
        text: string;
        width: number;
        height: number;
        colorDark: string;
        colorLight: string;
      }
    ) => unknown;
  }
}

interface QrCodeProps {
  batchId: string;
  size?: number;
  id?: string;
}

export const QrCode: React.FC<QrCodeProps> = ({ batchId, size = 128, id }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = '';
    if (typeof window.QRCode !== 'undefined') {
      new window.QRCode(el, {
        text: `https://tyreloop.demo/batch/${batchId}`,
        width: size,
        height: size,
        colorDark: '#063D2E',
        colorLight: '#ffffff',
      });
    } else {
      el.textContent = `QR: ${batchId}`;
    }
  }, [batchId, size]);

  return <div ref={ref} id={id} className="qr-box" />;
};
