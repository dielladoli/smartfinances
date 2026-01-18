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


// Connect to MySQL
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    echo "You must be logged in to add transactions.";
    exit;
}

// Ensure valid POST data
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isset($_POST['category'], $_POST['subcategory'], $_POST['amount'])) {
        echo "Missing transaction data.";
        exit;
    }

    $user_id = $_SESSION['user_id'];
    $category = trim($_POST['category']);
    $subcategory = trim($_POST['subcategory']);
    $amount = floatval($_POST['amount']);
    $date = date("Y-m-d");

    if ($amount <= 0) {
        echo "Amount must be greater than zero.";
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO transactions (user_id, category, subcategory, amount, date) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("issds", $user_id, $category, $subcategory, $amount, $date);

    if ($stmt->execute()) {
        echo "Transaction registered successfully!";
    } else {
        echo "Error: " . $stmt->error;
    }
}

$conn->close();
?>
