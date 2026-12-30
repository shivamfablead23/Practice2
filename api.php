<?php
$action = $_REQUEST['action'] ?? '';

if ($action === 'greet') {
    $name = htmlspecialchars($_GET['name'] ?? 'Guest', ENT_QUOTES, 'UTF-8');
    echo "Hello, {$name}!";
    exit;
}

if ($action === 'feedback') {
    $user = htmlspecialchars($_POST['username'] ?? '', ENT_QUOTES, 'UTF-8');
    $msg  = htmlspecialchars($_POST['message'] ?? '', ENT_QUOTES, 'UTF-8');
    echo "Saved feedback from <b>{$user}</b>: {$msg}";
    exit;
}

if ($action === 'status') {
    header('Content-Type: application/json');
    echo json_encode(['status' => 'ok', 'count' => 3]);
    exit;
}

http_response_code(400);
echo 'Invalid action';
?>