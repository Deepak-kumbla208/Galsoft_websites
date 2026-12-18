<?php
// Sends the "Book a demo" form to the support mailbox. Needs PHP 7.4 or later with mail() (GoDaddy cPanel has both).
// Answers with JSON: {"ok":true} only when the mail server has accepted the message.
declare(strict_types=1);

const SEND_TO = 'support@myshopza.com';
const SEND_FROM = 'support@myshopza.com';   // must be an address on this domain, or the mail is treated as spam
const MAX_PER_HOUR = 5;                     // messages from one internet connection

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function answer(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function field(string $name, int $max, bool $oneLine = true): string
{
    $v = $_POST[$name] ?? '';
    if (!is_string($v) || !preg_match('//u', $v)) {
        return '';
    }
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    // no hidden control characters; a one-line field can never add its own mail headers
    $v = preg_replace($oneLine ? '/[\x00-\x1F\x7F]+/u' : '/[\x00-\x09\x0B-\x1F\x7F]+/u', ' ', $v);
    return trim(preg_match('/^.{0,' . $max . '}/us', $v, $m) ? $m[0] : '');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    answer(405, ['ok' => false, 'reason' => 'method']);
}
// only this website may use the form
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$from = parse_url($origin, PHP_URL_HOST) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : '');
if ($origin === '' || strcasecmp($from, $_SERVER['HTTP_HOST'] ?? '') !== 0) {
    answer(403, ['ok' => false, 'reason' => 'origin']);
}
// a hidden box that people never see; only spam robots fill it in
if (field('website', 200) !== '') {
    answer(400, ['ok' => false, 'reason' => 'check']);
}

$name = field('name', 100);
$email = field('email', 200);
$phone = field('phone', 30);
$address = field('address', 200);
$message = field('message', 1500, false);
if ($name === '' || $phone === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    answer(422, ['ok' => false, 'reason' => 'check']);
}

// at most MAX_PER_HOUR messages per connection; the address itself is not stored, only a one-way code
$file = sys_get_temp_dir() . '/myshopza-form-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
$h = @fopen($file, 'c+');
if ($h && flock($h, LOCK_EX)) {
    $times = array_filter(explode(',', (string) stream_get_contents($h)), fn ($t) => (int) $t > time() - 3600);
    if (count($times) >= MAX_PER_HOUR) {
        answer(429, ['ok' => false, 'reason' => 'limit']);
    }
    $times[] = time();
    ftruncate($h, 0);
    rewind($h);
    fwrite($h, implode(',', $times));
    fclose($h);
}

$body = "Name: $name\nEmail: $email\nMobile: $phone\nShop address: " . ($address === '' ? 'Not given' : $address) . "\n\n$message\n";
$sent = mail(
    SEND_TO,
    'MyShopza demo request',
    chunk_split(base64_encode($body)),
    [
        'From' => 'MyShopza website <' . SEND_FROM . '>',
        'Reply-To' => $email,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ],
    '-f' . SEND_FROM
);
answer($sent ? 200 : 502, $sent ? ['ok' => true] : ['ok' => false, 'reason' => 'mail']);
