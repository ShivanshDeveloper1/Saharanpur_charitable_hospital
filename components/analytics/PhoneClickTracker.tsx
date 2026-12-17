'use client';

import { useEffect } from 'react';
import { trackDataLayerEvent } from '@/lib/analytics';

export default function PhoneClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest('a[href^="tel:"]')) return;

      trackDataLayerEvent('phone_click');
    }

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
