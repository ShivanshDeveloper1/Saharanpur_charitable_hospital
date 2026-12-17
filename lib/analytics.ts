export type TrackedEvent =
  | 'appointment_form_submit'
  | 'appointment_booking_success'
  | 'phone_click';

declare global {
  interface Window {
    dataLayer?: Array<{ event: TrackedEvent; [key: string]: unknown }>;
  }
}

export function trackDataLayerEvent(event: TrackedEvent): void {
  if (typeof window === 'undefined') return;

  const dataLayer = window.dataLayer ?? (window.dataLayer = []);
  dataLayer.push({ event });
}
