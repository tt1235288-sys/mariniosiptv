// Single place for customer contact settings.

// Redirect that forwards `?text=` to the business WhatsApp chat.
export const WHATSAPP_ENDPOINT = 'https://support-tv.online/';

export const EMAIL_DOMAIN = 'mariniosiptv.vip';

// The domain has no MX records, so mail to these addresses is not delivered.
// Set to true once mail has been set up and tested.
export const EMAIL_AVAILABLE: boolean = false;

export function whatsappUrl(message: string): string {
  return `${WHATSAPP_ENDPOINT}?text=${encodeURIComponent(message)}`;
}
