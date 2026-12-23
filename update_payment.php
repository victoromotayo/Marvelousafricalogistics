<?php
header('Content-Type: application/json');

// Database configuration (same as above)
$servername = "localhost";
$username = "Vickyvike";
$password = "@Victor.ng1";
$dbname = "talent_requests";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(['success' => false, 'error' => 'Connection failed: ' . $conn->connect_error]));
}

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

// Prepare update statement
$stmt = $conn->prepare("UPDATE requests SET 
    payment_reference = ?,
    payment_status = ?,
    payment_date = NOW()
    WHERE id = ?");

$stmt->bind_param("ssi", 
    $data['payment_reference'] ?? null,
    $data['status'],
    $data['request_id']
);

// Execute and respond
if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>