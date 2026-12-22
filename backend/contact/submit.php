<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/vendor/autoload.php';

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$allowedOrigin = rtrim(getenv('CONTACT_ALLOWED_ORIGIN') ?: '', '/');
$origin = rtrim($_SERVER['HTTP_ORIGIN'] ?? '', '/');
$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method === 'OPTIONS') {
    if ($allowedOrigin === '' || $origin === '' || !hash_equals($allowedOrigin, $origin)) {
        respond($allowedOrigin === '' ? 503 : 403, ['success' => false, 'error' => 'origin_not_allowed']);
    }
    header('Access-Control-Allow-Origin: ' . $allowedOrigin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    http_response_code(204);
    exit;
}
if ($method !== 'POST') respond(405, ['success' => false, 'error' => 'method_not_allowed']);
if ($allowedOrigin === '') respond(503, ['success' => false, 'error' => 'mailer_not_configured']);
if ($origin !== '' && !hash_equals($allowedOrigin, $origin)) respond(403, ['success' => false, 'error' => 'origin_not_allowed']);
if ($origin !== '') {
    header('Access-Control-Allow-Origin: ' . $allowedOrigin);
    header('Vary: Origin');
}

if (trim((string) ($_POST['website'] ?? '')) !== '') {
    respond(422, ['success' => false, 'error' => 'invalid_request']);
}

$firstName = trim((string) ($_POST['first_name'] ?? ''));
$lastName = trim((string) ($_POST['last_name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$phone = trim((string) ($_POST['phone'] ?? ''));
$subject = trim((string) ($_POST['subject'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));
$privacyConsent = ($_POST['privacy_consent'] ?? '') === 'yes';
$allowedSubjects = [
    'Allgemeine Anfrage', 'Sicherheitsdienst', 'Objektschutz', 'Veranstaltungssicherheit',
    'Empfangs- & Sicherheitsdienste', 'VIP- & Personenschutz', 'Sonstiges',
    'General enquiry', 'Security services', 'Property protection', 'Event security',
    'Reception & security services', 'VIP & personal protection', 'Other',
];

if (mb_strlen($firstName) < 2 || mb_strlen($firstName) > 80 || mb_strlen($lastName) < 2 || mb_strlen($lastName) > 80
    || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254 || mb_strlen($phone) > 60
    || !in_array($subject, $allowedSubjects, true) || mb_strlen($message) < 10 || mb_strlen($message) > 6000 || !$privacyConsent) {
    respond(422, ['success' => false, 'error' => 'invalid_contact_request']);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateDir = sys_get_temp_dir() . '/mv-contact-rate';
if (!is_dir($rateDir) && !mkdir($rateDir, 0700, true) && !is_dir($rateDir)) {
    respond(503, ['success' => false, 'error' => 'temporarily_unavailable']);
}
$rateFile = $rateDir . '/' . hash('sha256', $ip);
$lastRequest = is_file($rateFile) ? (int) file_get_contents($rateFile) : 0;
if ($lastRequest > time() - 20) respond(429, ['success' => false, 'error' => 'too_many_requests']);
file_put_contents($rateFile, (string) time(), LOCK_EX);

$smtpHost = getenv('SMTP_HOST') ?: '';
$smtpUser = getenv('SMTP_USERNAME') ?: '';
$smtpPassword = getenv('SMTP_PASSWORD') ?: '';
$smtpPort = (int) (getenv('SMTP_PORT') ?: 587);
$smtpEncryption = getenv('SMTP_ENCRYPTION') ?: PHPMailer::ENCRYPTION_STARTTLS;
$fromEmail = getenv('SMTP_FROM_EMAIL') ?: '';
if ($smtpHost === '' || $smtpUser === '' || $smtpPassword === '' || $fromEmail === '') {
    error_log('Contact mailer is not configured.');
    respond(503, ['success' => false, 'error' => 'mailer_not_configured']);
}

$fullName = $firstName . ' ' . $lastName;
$plainText = "Neue Kontaktanfrage über die MV SECURITY Website\n\n"
    . "Name: {$fullName}\nE-Mail: {$email}\nTelefon: {$phone}\nBetreff: {$subject}\n\nNachricht:\n{$message}\n\nDatenschutzeinwilligung: erteilt";

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUser;
    $mail->Password = $smtpPassword;
    $mail->SMTPSecure = $smtpEncryption;
    $mail->Port = $smtpPort;
    $mail->Timeout = 20;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($fromEmail, 'MV SECURITY Kontakt');
    $mail->addAddress('info@maximum-vigilance.de');
    $mail->addReplyTo($email, $fullName);
    $mail->Subject = 'Kontaktanfrage: ' . preg_replace('/[\r\n]+/', ' ', $subject);
    $mail->Body = $plainText;
    $mail->send();
    respond(200, ['success' => true]);
} catch (Exception $exception) {
    error_log('Contact email delivery failed.');
    respond(502, ['success' => false, 'error' => 'delivery_failed']);
}
