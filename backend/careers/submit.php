<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/vendor/autoload.php';

header('Content-Type: application/json; charset=utf-8');
$allowedOrigin = getenv('CAREERS_ALLOWED_ORIGIN') ?: '';
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($allowedOrigin !== '' && hash_equals($allowedOrigin, $origin)) {
    header('Access-Control-Allow-Origin: ' . $allowedOrigin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'method_not_allowed']);
    exit;
}

function respond(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// Simple per-IP throttle; no application content is written to the log.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateKey = hash('sha256', $ip);
$rateDir = sys_get_temp_dir() . '/mv-careers-rate';
if (!is_dir($rateDir) && !mkdir($rateDir, 0700, true) && !is_dir($rateDir)) {
    respond(503, ['success' => false, 'error' => 'temporarily_unavailable']);
}
$rateFile = $rateDir . '/' . $rateKey;
$lastRequest = is_file($rateFile) ? (int) file_get_contents($rateFile) : 0;
if ($lastRequest > time() - 30) {
    respond(429, ['success' => false, 'error' => 'too_many_requests']);
}
file_put_contents($rateFile, (string) time(), LOCK_EX);

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$phone = trim((string) ($_POST['phone'] ?? ''));
$location = trim((string) ($_POST['location'] ?? ''));
$qualification = trim((string) ($_POST['qualification'] ?? ''));
$area = trim((string) ($_POST['area'] ?? ''));
$experience = trim((string) ($_POST['experience'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));
$consent = ($_POST['privacy_consent'] ?? '') === 'yes';

if (mb_strlen($name) < 2 || mb_strlen($name) > 160 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || strlen($email) > 254 || mb_strlen($phone) < 5 || mb_strlen($phone) > 60
    || $qualification === '' || $area === '' || $experience === '' || !$consent
    || mb_strlen($location) > 160 || mb_strlen($message) > 4000) {
    respond(422, ['success' => false, 'error' => 'invalid_application']);
}

$allowedAreas = [
    'Sicherheitsdienst & Bewachung', 'Objektschutz', 'Veranstaltungssicherheit',
    'Empfangs- & Sicherheitsdienste', 'VIP- & Personenschutz',
    'Security services & guarding', 'Property protection', 'Event security',
    'Reception & security services', 'VIP & personal protection',
];
$allowedQualifications = [
    'Sachkundeprüfung §34a', 'Unterrichtung §34a', 'Fachkraft für Schutz und Sicherheit', 'Andere Qualifikation / Noch keine',
    '§34a specialist examination', '§34a instruction', 'Certified security professional', 'Other qualification / None yet',
];
$allowedExperience = [
    'Keine Berufserfahrung', 'Weniger als 2 Jahre', 'bis 5 Jahre', 'Mehr als 5 Jahre',
    'No professional experience', 'Less than 2 years', 'Up to 5 years', 'More than 5 years',
];
if (!in_array($area, $allowedAreas, true) || !in_array($qualification, $allowedQualifications, true)
    || !in_array($experience, $allowedExperience, true)) {
    respond(422, ['success' => false, 'error' => 'invalid_application']);
}

$attachments = [];
$maxFileSize = 10 * 1024 * 1024;
$allowedMimes = ['application/pdf', 'image/jpeg', 'image/png'];
$uploads = $_FILES['documents'] ?? null;
if (is_array($uploads) && isset($uploads['tmp_name']) && is_array($uploads['tmp_name'])) {
    $count = count($uploads['tmp_name']);
    if ($count > 5) respond(422, ['success' => false, 'error' => 'too_many_files']);
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    for ($i = 0; $i < $count; $i++) {
        $error = $uploads['error'][$i] ?? UPLOAD_ERR_NO_FILE;
        if ($error === UPLOAD_ERR_NO_FILE) continue;
        $path = $uploads['tmp_name'][$i] ?? '';
        $size = (int) ($uploads['size'][$i] ?? 0);
        $originalName = basename((string) ($uploads['name'][$i] ?? 'document'));
        $mime = is_uploaded_file($path) ? $finfo->file($path) : false;
        if ($error !== UPLOAD_ERR_OK || !is_uploaded_file($path) || $size < 1 || $size > $maxFileSize || !in_array($mime, $allowedMimes, true)) {
            respond(422, ['success' => false, 'error' => 'invalid_upload']);
        }
        $attachments[] = [$path, preg_replace('/[^A-Za-z0-9._-]/', '_', $originalName), $mime];
    }
}

$smtpHost = getenv('SMTP_HOST') ?: '';
$smtpUser = getenv('SMTP_USERNAME') ?: '';
$smtpPassword = getenv('SMTP_PASSWORD') ?: '';
$smtpPort = (int) (getenv('SMTP_PORT') ?: 587);
$smtpEncryption = getenv('SMTP_ENCRYPTION') ?: PHPMailer::ENCRYPTION_STARTTLS;
$fromEmail = getenv('SMTP_FROM_EMAIL') ?: '';
if ($smtpHost === '' || $smtpUser === '' || $smtpPassword === '' || $fromEmail === '') {
    error_log('Careers mailer is not configured.');
    respond(503, ['success' => false, 'error' => 'mailer_not_configured']);
}

$plainText = "Neue Bewerbung über das MV SECURITY Karriereformular\n\n"
    . "Name: {$name}\nE-Mail: {$email}\nTelefon: {$phone}\nWohnort: {$location}\n"
    . "Qualifikation: {$qualification}\nEinsatzbereich: {$area}\nBerufserfahrung: {$experience}\n\nNachricht:\n{$message}\n\nDatenschutz-Einwilligung: erteilt";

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
    $mail->setFrom($fromEmail, 'MV SECURITY Karriere');
    $mail->addAddress('bewerbung@maximum-vigilance.de');
    $mail->addReplyTo($email, $name);
    foreach ($attachments as [$path, $safeName, $mime]) $mail->addAttachment($path, $safeName, PHPMailer::ENCODING_BASE64, $mime);
    $mail->Subject = 'Neue Bewerbung – ' . preg_replace('/[\r\n]+/', ' ', $name);
    $mail->Body = $plainText;
    $mail->send();
    respond(200, ['success' => true]);
} catch (Exception $exception) {
    error_log('Careers email delivery failed.');
    respond(502, ['success' => false, 'error' => 'delivery_failed']);
}
