# Careers form endpoint

The form submits multipart `POST` requests to `VITE_CAREERS_API_URL`. Build the frontend with that variable set to the HTTPS URL of this PHP endpoint, for example the endpoint deployed on the Netcup hosting account. No SMTP credentials belong in the frontend.

Deploy `submit.php` and install the backend-only dependency with `composer install --no-dev`. Set these environment variables in the PHP hosting environment:

- `SMTP_HOST`, `SMTP_PORT` (normally 587), `SMTP_USERNAME`, `SMTP_PASSWORD`
- `SMTP_ENCRYPTION` (`tls` for STARTTLS, or `ssl` for implicit TLS)
- `SMTP_FROM_EMAIL` (a sender address authorized for this mailbox)
- `CAREERS_ALLOWED_ORIGIN` (the exact HTTPS origin serving the frontend)

The recipient is fixed in the endpoint as `bewerbung@maximum-vigilance.de`. The endpoint accepts PDF/JPEG/PNG uploads up to 10 MB per file, up to five files, validates MIME types, rate-limits requests, and does not persist uploads after PHP finishes the request. Configure `upload_max_filesize` and `post_max_size` high enough for the supported upload size. Keep `vendor/` private to the backend deployment and do not commit SMTP secrets.

The endpoint is not active until it has been deployed with Composer dependencies, SMTP credentials and the frontend build-time API URL configured.
