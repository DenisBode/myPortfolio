<?php
declare(strict_types=1);

/**
 * Receives the contact form of the portfolio as JSON and sends it as an e-mail.
 * The address comes from send-mail.config.php, which is not part of the repository.
 * No CORS headers are sent: the form is posted from the same domain.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 100;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 5000;

/**
 * Ends the request with a JSON answer.
 */
function respond(int $status, bool $success, string $error = ''): never
{
    http_response_code($status);
    echo json_encode($success ? ['success' => true] : ['success' => false, 'error' => $error]);
    exit;
}

/**
 * Loads the address of the website from the config file next to this script.
 */
function loadSiteEmail(): string
{
    $path = __DIR__ . '/send-mail.config.php';
    $config = is_file($path) ? require $path : [];
    $email = $config['siteEmail'] ?? '';
    if (!is_string($email) || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
        respond(500, false, 'Mail is not configured');
    }
    return $email;
}

/**
 * Reads the JSON body of the request.
 *
 * @return array<string, mixed>
 */
function readPayload(): array
{
    $params = json_decode(file_get_contents('php://input') ?: '', true);
    if (json_last_error() !== JSON_ERROR_NONE || !is_array($params)) {
        respond(400, false, 'Invalid JSON');
    }
    return $params;
}

/**
 * Gives a text field of the payload without surrounding spaces.
 */
function readText(array $params, string $key): string
{
    $value = $params[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

/**
 * Checks the values the same way the form in the browser does.
 */
function isValid(string $name, string $email, string $message): bool
{
    $nameLength = mb_strlen($name);
    $messageLength = mb_strlen($message);
    return $nameLength >= MIN_NAME_LENGTH && $nameLength <= MAX_NAME_LENGTH
        && filter_var($email, FILTER_VALIDATE_EMAIL) !== false
        && $messageLength >= MIN_MESSAGE_LENGTH && $messageLength <= MAX_MESSAGE_LENGTH;
}

/**
 * Sends the message to the owner. The visitor's address only goes into Reply-To.
 */
function sendMail(string $siteEmail, string $name, string $email, string $message): bool
{
    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
    $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
    $body = "<strong>Name:</strong> {$safeName}<br><strong>E-Mail:</strong> {$safeEmail}<br><br>"
        . "<strong>Nachricht:</strong><br>{$safeMessage}";
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=utf-8',
        "From: Portfolio Kontakt <{$siteEmail}>",
        "Reply-To: {$email}",
        "Return-Path: {$siteEmail}",
    ];
    $subject = mb_encode_mimeheader('Neue Nachricht über das Portfolio', 'UTF-8');
    return mail($siteEmail, $subject, $body, implode("\r\n", $headers), '-f ' . $siteEmail);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Method not allowed');
}

$params = readPayload();

// Hidden field that only bots fill in: pretend everything worked.
if (readText($params, 'website') !== '') {
    respond(200, true);
}

$siteEmail = loadSiteEmail();
$name = str_replace(["\r", "\n"], ' ', readText($params, 'name'));
$email = readText($params, 'email');
$message = readText($params, 'message');

if (!isValid($name, $email, $message)) {
    respond(400, false, 'Invalid input data');
}

$isSent = sendMail($siteEmail, $name, $email, $message);
$isSent ? respond(200, true) : respond(500, false, 'Mail delivery failed');
