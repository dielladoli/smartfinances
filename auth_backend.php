<?php
session_start();
$servername = "localhost";
$username = "root"; 
$password = ""; 
$dbname = "project_db";

// Connect to MySQL
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

// Debugging: Uncomment to see incoming POST data
// var_dump($_POST);
// exit();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    if (!isset($_POST['username'])) {
        echo "Missing username.";
        exit;
    }

    $user = trim($_POST['username']);

    if (isset($_POST['check_user'])) {
        $checkUser = $conn->prepare("SELECT id FROM users WHERE username=?");
        $checkUser->bind_param("s", $user);
        $checkUser->execute();
        $checkUser->store_result();

        echo ($checkUser->num_rows == 0) ? "User not found" : "User exists";
        exit;
    }

    if (isset($_POST['signup'])) {
        if (!isset($_POST['password'])) {
            echo "Missing password.";
            exit;
        }
    
        $pass = trim($_POST['password']);
    
        if (empty($user) || empty($pass)) {
            echo "Username and password cannot be empty.";
            exit;
        }
    
        // Check if username exists
        $checkUser = $conn->prepare("SELECT id FROM users WHERE username=?");
        $checkUser->bind_param("s", $user);
        $checkUser->execute();
        $checkUser->store_result();
    
        if ($checkUser->num_rows > 0) {
            echo "Username already exists. Choose a different one.";
        } else {
            $hashed_pass = password_hash($pass, PASSWORD_BCRYPT);
            $stmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
            $stmt->bind_param("ss", $user, $hashed_pass);
    
            if ($stmt->execute()) {
                // Create default user transaction data
                $user_id = $stmt->insert_id;
                $createTransactionTable = $conn->prepare("INSERT INTO transactions (user_id, category, subcategory, amount, date) VALUES (?, 'System', 'Welcome', 0, NOW())");
                $createTransactionTable->bind_param("i", $user_id);
                $createTransactionTable->execute();
    
                echo "Sign-up successful! You can now log in.";
            } else {
                echo "Sign-up failed: " . $stmt->error;
            }
        }
        exit;    
    }
    

    if (isset($_POST['login'])) {
        if (!isset($_POST['password'])) {
            echo "Missing password.";
            exit;
        }

        $pass = trim($_POST['password']);
        
        $stmt = $conn->prepare("SELECT id, password FROM users WHERE username=?");
        $stmt->bind_param("s", $user);
        $stmt->execute();
        $stmt->store_result();

        if ($stmt->num_rows == 0) {
            echo "Invalid username. Please sign up first.";
            exit;
        }

        $stmt->bind_result($id, $stored_pass);
        $stmt->fetch();

        if (password_verify($pass, $stored_pass)) {
            $_SESSION['user_id'] = $id;
            $_SESSION['username'] = $user;
            echo "dashboard.html";
        } else {
            echo "Incorrect password. Try again.";
        }
        exit;
    }
}

$conn->close();
?>
