<?php
/**
 * Lead endpoint for zaporizkasich.com
 * Receives form POSTs from the site and e-mails them to the hotel.
 * Configure LEAD_TO (and optionally a Telegram bot) below.
 */
declare(strict_types=1);

const LEAD_TO   = 'zaporizkasich@ukr.net';
const LEAD_FROM = 'no-reply@zaporizkasich.com';
// Optional: Telegram notifications. Leave empty to disable.
const TG_TOKEN  = '';
const TG_CHAT   = '';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method']);
    exit;
}

$f = static fn(string $k, int $max = 500): string => mb_substr(trim(strip_tags((string)($_POST[$k] ?? ''))), 0, $max);

// honeypot — bots fill it, people don't see it
if ($f('website') !== '') { echo json_encode(['ok' => true]); exit; }

$name  = $f('name', 100);
$phone = $f('phone', 40);
if (mb_strlen($name) < 2 || strlen(preg_replace('/\D/', '', $phone)) < 9) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

// very small rate limit per IP (10 / 10 min)
$ip  = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rl  = sys_get_temp_dir() . '/zs-lead-' . md5($ip);
$log = is_file($rl) ? array_filter(explode(',', (string)file_get_contents($rl)), fn($t) => (int)$t > time() - 600) : [];
if (count($log) >= 10) { http_response_code(429); echo json_encode(['ok' => false, 'error' => 'rate']); exit; }
$log[] = time();
@file_put_contents($rl, implode(',', $log));

$types = ['booking' => 'Бронювання номера', 'table' => 'Бронювання столика', 'new-year' => 'Новий рік', 'activity' => 'Дозвілля', 'event' => 'Особлива подія', 'spa' => 'SPA', 'review' => 'Відгук', 'question' => 'Питання'];
$type  = $types[$f('type', 30)] ?? 'Заявка';

$rows = [
    'Тип'          => $type,
    'Звідки'       => $f('context', 200),
    'Ім’я'         => $name,
    'Телефон'      => $phone,
    'Email'        => $f('email', 120),
    'Дата / заїзд' => $f('checkin', 20),
    'Виїзд'        => $f('checkout', 20),
    'Час'          => $f('time', 10),
    'Гостей'       => $f('guests', 10),
    'Повідомлення' => $f('message', 3000),
    'Сторінка'     => $f('page', 300),
];
$text = '';
foreach ($rows as $k => $v) { if ($v !== '') $text .= "$k: $v\n"; }
$text .= 'Надіслано: ' . date('d.m.Y H:i') . "\n";

$subject = '=?UTF-8?B?' . base64_encode("Заявка з сайту: $type — $name") . '?=';
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: =?UTF-8?B?' . base64_encode('Сайт «Запорізька Січ»') . '?= <' . LEAD_FROM . '>',
]);
$sent = @mail(LEAD_TO, $subject, $text, $headers);

if (TG_TOKEN !== '' && TG_CHAT !== '') {
    $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => 'Content-Type: application/x-www-form-urlencoded', 'content' => http_build_query(['chat_id' => TG_CHAT, 'text' => "🔔 $type\n\n$text"]), 'timeout' => 5]]);
    $tg = @file_get_contents('https://api.telegram.org/bot' . TG_TOKEN . '/sendMessage', false, $ctx);
    $sent = $sent || $tg !== false;
}

if (!$sent) { http_response_code(500); echo json_encode(['ok' => false, 'error' => 'send']); exit; }
echo json_encode(['ok' => true]);
