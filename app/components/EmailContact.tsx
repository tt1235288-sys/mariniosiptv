import { EMAIL_AVAILABLE, EMAIL_DOMAIN, whatsappUrl } from '@/lib/contact';

// Shows a mailto link once mail is set up (EMAIL_AVAILABLE in lib/contact.ts).
// Until then it says so and offers WhatsApp, so no message is sent to a dead address.
export default function EmailContact({
  user,
  topic,
  className = '',
}: {
  user: string;
  topic: string;
  className?: string;
}) {
  const address = `${user}@${EMAIL_DOMAIN}`;
  const linkClass = `text-yellow-400 hover:text-yellow-300 transition-colors ${className}`;

  if (EMAIL_AVAILABLE) {
    return (
      <a href={`mailto:${address}`} className={linkClass}>
        {address}
      </a>
    );
  }

  return (
    <span>
      Temporarily unavailable.{' '}
      <a
        href={whatsappUrl(`Hello, I am contacting you about: ${topic}`)}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={`underline ${linkClass}`}
      >
        Contact us on WhatsApp
      </a>
    </span>
  );
}
