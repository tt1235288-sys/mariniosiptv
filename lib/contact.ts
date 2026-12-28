// Single place for customer contact settings.

// Redirect that forwards `?text=` to the business WhatsApp chat.
//
// Known issue, checked on 2026-12-24: this address redirects to wa.me, and wa.me turns every emoji
// in the text into "\uFFFD" (the replacement character). Links built here are correct, so the fix
// belongs on support-tv.online, outside this project. Its redirect should go to
//   https://api.whatsapp.com/send?phone=<number>&text=<the same encoded text>
// which keeps emoji. Until then, do not put emoji in prepared messages.
export const WHATSAPP_ENDPOINT = 'https://support-tv.online/';

export const EMAIL_DOMAIN = 'mariniosiptv.vip';

// The domain has no MX records, so mail to these addresses is not delivered.
// Set to true once mail has been set up and tested.
export const EMAIL_AVAILABLE: boolean = false;

export function whatsappUrl(message: string): string {
  return `${WHATSAPP_ENDPOINT}?text=${encodeURIComponent(message)}`;
}
