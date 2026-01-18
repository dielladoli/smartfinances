<?php
session_start();
header("Content-Type: application/json");

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "project_db";
$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(["error" => "DB error"]);
    exit;
}

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit;
}

$user_id = $_SESSION['user_id'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['add_income'])) {
        $amount = floatval($_POST['add_income']);
        if ($amount <= 0) {
            echo "Invalid amount.";
            exit;
        }
        $stmt = $conn->prepare("INSERT INTO balances (user_id, balance)
                                VALUES (?, ?)
                                ON DUPLICATE KEY UPDATE balance = balance + VALUES(balance)");
        $stmt->bind_param("id", $user_id, $amount);
        $stmt->execute();
        echo "Income added successfully!";
        exit;
    }
}

$balance = 0.0;
$spent = 0.0;

$stmt = $conn->prepare("SELECT balance FROM balances WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$stmt->bind_result($b);
if ($stmt->fetch()) $balance = $b;
$stmt->close();

$stmt = $conn->prepare("SELECT SUM(amount) FROM transactions WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$stmt->bind_result($s);
$stmt->fetch();
$spent = $s ?? 0;
$stmt->close();

echo json_encode(["balance" => $balance, "spent" => $spent]);
$conn->close();
?>