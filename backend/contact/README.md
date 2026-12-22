# Contact form endpoint

Deploy `submit.php` on the PHP host and run `composer install --no-dev` in this directory. The frontend submits to the HTTPS URL configured at build time as `VITE_CONTACT_API_URL`.

Configure these variables in the PHP hosting environment; SMTP credentials must never be added to the frontend:

- `SMTP_HOST`, `SMTP_PORT` (normally 587), `SMTP_USERNAME`, `SMTP_PASSWORD`
- `SMTP_ENCRYPTION` (`tls` for STARTTLS, or `ssl` for implicit TLS)
- `SMTP_FROM_EMAIL` (a sender address authorized for this mailbox)
- `CONTACT_ALLOWED_ORIGIN` (the exact HTTPS frontend origin, without a trailing slash)

The recipient is fixed to `info@maximum-vigilance.de`. The endpoint validates all fields and privacy consent, rejects a filled honeypot, rate-limits requests, and does not persist the submitted message. It does not report success until PHPMailer confirms delivery to the configured SMTP server.

The endpoint is not active until it has been deployed with Composer dependencies, SMTP credentials and the frontend build-time API URL configured. The site intentionally displays an unavailable message while `VITE_CONTACT_API_URL` is unset.
