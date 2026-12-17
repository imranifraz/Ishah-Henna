<?php
// For Hostinger / any PHP hosting: returns the latest @ishahhenna reels as JSON.
header('Content-Type: application/json');
header('Cache-Control: public, max-age=1800');
$cache = sys_get_temp_dir() . '/ishah_reels.json';
if (is_file($cache) && time() - filemtime($cache) < 1800) { readfile($cache); exit; }
$ch = curl_init('https://www.instagram.com/ishahhenna/embed/');
curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15, CURLOPT_FOLLOWLOCATION => true,
  CURLOPT_USERAGENT => 'Mozilla/5.0 Chrome/131']);
$html = curl_exec($ch);
$reels = [];
if ($html && preg_match_all('/shortcode_media\\\\":\{\\\\"__typename\\\\":\\\\"(\w+)\\\\".{0,400}?\\\\"shortcode\\\\":\\\\"([\w-]+)\\\\"/s', $html, $m, PREG_SET_ORDER)) {
  foreach ($m as $x) if ($x[1] === 'GraphVideo')
    $reels[] = ['id' => $x[2], 'permalink' => "https://www.instagram.com/reel/{$x[2]}/", 'thumb' => null];
}
if (!$reels) { http_response_code(502); echo '{"error":"Could not load reels"}'; exit; }
$out = json_encode(['reels' => $reels]);
@file_put_contents($cache, $out);
echo $out;
