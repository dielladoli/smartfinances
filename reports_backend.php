<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    echo "Access denied.";
    exit;
}

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "project_db";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die(json_encode(["labels" => [], "values" => []]));
}

$user_id = $_SESSION['user_id'];

$sql = "SELECT category, SUM(amount) AS total FROM transactions WHERE user_id = ? GROUP BY category";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

$labels = [];
$values = [];

while ($row = $result->fetch_assoc()) {
    $labels[] = $row['category'];
    $values[] = round($row['total'], 2);
}

echo json_encode([
    "labels" => $labels,
    "values" => $values
]);

$conn->close();
?>