<?php
/**
 * Tekfound System — website inquiry handler
 * --------------------------------------------------------------
 * Receives the contact form (multipart/form-data) and emails it, with the
 * optional attachment, to the company inbox. Works on any standard PHP host
 * (cPanel / Hostinger / GoDaddy etc.) that has PHP's mail() configured.
 *
 * Responds with JSON: { "ok": true } or { "ok": false, "error": "..." }.
 * The website falls back to WhatsApp / email automatically if this fails.
 *
 * NOT USED ON VERCEL — the Vercel deployment uses src/pages/api/contact.ts instead.
 * For a classic PHP host: copy this file into public/, set SITE.formEndpoint to
 * '/contact-handler.php' (and maxUploadMB to 10) in src/config/site.ts, then rebuild.
 *
 * CONFIGURE: change the three constants below if needed.
 */

declare(strict_types=1);

const TO_EMAIL   = 'info@tekfound.com';        // where inquiries are delivered
const FROM_EMAIL = 'no-reply@tekfound.com';    // must be a mailbox on your own domain (SPF/DKIM)
const MAX_BYTES  = 10 * 1024 * 1024;           // 10 MB attachment limit

const ALLOWED_EXT = ['pdf', 'zip', 'rar', '7z', 'jpg', 'jpeg', 'png', 'xlsx', 'csv', 'txt'];
const INQUIRY_OPTIONS = [
    'Custom Hardware Design & Prototyping',
    'PCB Layout',
    'Reverse Engineering',
    'Pilot Production',
    'Mass Production',
    'Industrial PCB Repair',
    'Other Technical Inquiry',
];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** Trim, strip control characters and limit length. */
function clean(string $key, int $max = 200, bool $multiline = false): string
{
    $v = isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : '';
    $v = $multiline
        ? preg_replace('/[^\P{C}\n\t]/u', '', $v)
        : preg_replace('/[\p{C}]/u', ' ', $v);
    return mb_substr((string) $v, 0, $max);
}

/** Prevent header injection for anything placed into a mail header. */
function header_safe(string $v): string
{
    return trim(str_replace(["\r", "\n", '%0a', '%0d'], ' ', $v));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Same-origin check (best effort; browsers send Origin on POST).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host   = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $host)) {
    respond(403, ['ok' => false, 'error' => 'Forbidden']);
}

// Honeypot: real users never fill this hidden field.
if (!empty($_POST['website'])) {
    respond(200, ['ok' => true]);
}

// Basic rate limit: one submission per 30 seconds per session.
if (session_status() === PHP_SESSION_NONE) {
    @session_start();
}
$now = time();
if (isset($_SESSION['tf_last']) && $now - (int) $_SESSION['tf_last'] < 30) {
    respond(429, ['ok' => false, 'error' => 'Please wait a moment before sending again.']);
}

$name    = clean('name', 100);
$company = clean('company', 120);
$email   = clean('email', 160);
$phone   = clean('phone', 20);
$inquiry = clean('inquiry', 80);
$message = clean('message', 4000, true);
$nda     = clean('nda', 3) === 'yes';

$errors = [];
if (mb_strlen($name) < 2) {
    $errors[] = 'name';
}
if (!preg_match('/^[0-9+()\-\s]{7,20}$/', $phone)) {
    $errors[] = 'phone';
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
if (!in_array($inquiry, INQUIRY_OPTIONS, true)) {
    $errors[] = 'inquiry';
}
if ($errors) {
    respond(422, ['ok' => false, 'error' => 'Please check: ' . implode(', ', $errors)]);
}

// Optional attachment
$attachment = null;
if (isset($_FILES['attachment']) && is_array($_FILES['attachment']) && ($_FILES['attachment']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
    $f = $_FILES['attachment'];
    if ($f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) {
        respond(400, ['ok' => false, 'error' => 'The file could not be uploaded.']);
    }
    if ($f['size'] > MAX_BYTES) {
        respond(413, ['ok' => false, 'error' => 'File is larger than 10 MB.']);
    }
    $orig = basename((string) $f['name']);
    $ext  = strtolower(pathinfo($orig, PATHINFO_EXTENSION));
    if (!in_array($ext, ALLOWED_EXT, true)) {
        respond(415, ['ok' => false, 'error' => 'This file type is not accepted.']);
    }
    $safeName = preg_replace('/[^A-Za-z0-9._-]+/', '_', pathinfo($orig, PATHINFO_FILENAME));
    $safeName = substr($safeName ?: 'attachment', 0, 80) . '.' . $ext;
    $attachment = [
        'name' => $safeName,
        'data' => (string) file_get_contents($f['tmp_name']),
    ];
}

// Compose the email
$subject = header_safe('Website inquiry: ' . $inquiry . ' — ' . $name);
$lines = [
    'New inquiry from tekfound.com',
    str_repeat('-', 40),
    'Name:         ' . $name,
    'Company:      ' . ($company !== '' ? $company : '—'),
    'Email:        ' . ($email !== '' ? $email : '—'),
    'Contact no.:  ' . $phone,
    'Inquiry for:  ' . $inquiry,
    'NDA request:  ' . ($nda ? 'Yes — client wants an NDA first' : 'No'),
    'Attachment:   ' . ($attachment ? $attachment['name'] : 'None'),
    '',
    'Details:',
    $message !== '' ? $message : '—',
    '',
    str_repeat('-', 40),
    'Sent: ' . gmdate('Y-m-d H:i') . ' UTC · IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'),
];
$text = implode("\r\n", $lines);

$boundary = 'tf_' . bin2hex(random_bytes(12));
$headers  = [
    'From: Tekfound Website <' . FROM_EMAIL . '>',
    'MIME-Version: 1.0',
    'X-Mailer: Tekfound-Website',
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . header_safe($name) . ' <' . header_safe($email) . '>';
}

if ($attachment) {
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';
    $body  = "--$boundary\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $text . "\r\n\r\n";
    $body .= "--$boundary\r\n";
    $body .= 'Content-Type: application/octet-stream; name="' . $attachment['name'] . "\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n";
    $body .= 'Content-Disposition: attachment; filename="' . $attachment['name'] . "\"\r\n\r\n";
    $body .= chunk_split(base64_encode($attachment['data'])) . "\r\n";
    $body .= "--$boundary--";
} else {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $headers[] = 'Content-Transfer-Encoding: 8bit';
    $body = $text;
}

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = @mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'Mail could not be sent.']);
}

$_SESSION['tf_last'] = $now;
respond(200, ['ok' => true]);
