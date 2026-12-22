<?php
declare(strict_types=1);

/**
 * Stores which projects are switched out of the portfolio for every visitor.
 * GET returns the hidden project keys, POST replaces them and needs the owner's password.
 * The password is never stored: project-visibility.config.php only holds a salted PBKDF2 hash
 * and is not part of the repository.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const STORE_FILE = __DIR__ . '/project-visibility.json';
const CONFIG_FILE = __DIR__ . '/project-visibility.config.php';
const MAX_KEYS = 20;
const HASH_LENGTH = 64;
const WRONG_PASSWORD_DELAY_SECONDS = 2;

/**
 * Ends the request with a JSON answer.
 *
 * @param array<string, mixed> $body
 */
function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/**
 * Keeps only values that look like project keys, each once.
 *
 * @return list<string>
 */
function cleanKeys(mixed $keys): array
{
    if (!is_array($keys)) {
        return [];
    }
    $valid = array_filter($keys, fn ($key) => is_string($key) && preg_match('/^[A-Za-z]{1,30}$/', $key) === 1);
    return array_slice(array_values(array_unique($valid)), 0, MAX_KEYS);
}

/**
 * Reads the hidden project keys, an empty list while nothing was saved yet.
 *
 * @return list<string>
 */
function readHidden(): array
{
    $content = is_file(STORE_FILE) ? file_get_contents(STORE_FILE) : false;
    return $content === false ? [] : cleanKeys(json_decode($content, true));
}

/**
 * Checks the password against the salted hash of the config file.
 */
function isPasswordValid(string $password): bool
{
    $config = is_file(CONFIG_FILE) ? require CONFIG_FILE : [];
    $salt = $config['salt'] ?? '';
    $hash = $config['hash'] ?? '';
    $iterations = $config['iterations'] ?? 0;
    if (!is_string($salt) || !is_string($hash) || !is_int($iterations) || $iterations < 1 || $hash === '') {
        respond(500, ['success' => false, 'error' => 'Not configured']);
    }
    $candidate = hash_pbkdf2('sha256', $password, $salt, $iterations, HASH_LENGTH);
    return hash_equals($hash, $candidate);
}

/**
 * Replaces the hidden project keys after the password was checked.
 */
function saveHidden(): never
{
    $params = json_decode(file_get_contents('php://input') ?: '', true);
    $password = is_array($params) && is_string($params['password'] ?? null) ? $params['password'] : '';
    if ($password === '' || !isPasswordValid($password)) {
        sleep(WRONG_PASSWORD_DELAY_SECONDS);
        respond(401, ['success' => false, 'error' => 'Wrong password']);
    }
    $hidden = cleanKeys($params['hidden'] ?? []);
    if (file_put_contents(STORE_FILE, json_encode($hidden), LOCK_EX) === false) {
        respond(500, ['success' => false, 'error' => 'Could not save']);
    }
    respond(200, ['success' => true, 'hidden' => $hidden]);
}

match ($_SERVER['REQUEST_METHOD']) {
    'GET' => respond(200, ['hidden' => readHidden()]),
    'POST' => saveHidden(),
    default => respond(405, ['success' => false, 'error' => 'Method not allowed']),
};
