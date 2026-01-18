<?php
session_start();

$response = [
    "guest" => !isset($_SESSION['user_id']),
    "username" => isset($_SESSION['username']) ? $_SESSION['username'] : "Guest"
];

header('Content-Type: application/json');
echo json_encode($response);
?>
