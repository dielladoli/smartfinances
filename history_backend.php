<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    echo json_encode([]); // must return JSON
    exit;
}

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "project_db";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    echo json_encode([]); // again, valid JSON
    exit;
}

$user_id = $_SESSION['user_id'];

$stmt = $conn->prepare("SELECT date, category, subcategory, amount FROM transactions WHERE user_id = ? ORDER BY date DESC");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

$transactions = [];

while ($row = $result->fetch_assoc()) {
    $transactions[] = $row;
}

echo json_encode($transactions);
$conn->close();
?>
