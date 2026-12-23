<?php
header('Content-Type: application/json');

// Database configuration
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

// Prepare SQL statement
$stmt = $conn->prepare("INSERT INTO requests (
    company_name, company_address, company_email, contact_name, phone, 
    company_description, job_type, gender_preference, experience, 
    skills, continent, country, state, urgency, selection_process, 
    additional_services, additional_notes, job_type_price, experience_price, 
    skills_price, location_price, urgency_price, service_price, total_amount
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

if (!$stmt) {
    echo json_encode(['success' => false, 'error' => 'Prepare failed: ' . $conn->error]);
    exit;
}

// Bind parameters
$skillsJson = json_encode($data['skills'] ?? []);
$servicesJson = json_encode($data['services'] ?? []);

$stmt->bind_param("ssssssssssssssssssdddddd", 
    $data['company-name'],
    $data['company-address'],
    $data['company-email'],
    $data['contact-name'],
    $data['phone'],
    $data['company-description'],
    $data['job-type'],
    $data['gender-preference'],
    $data['experience'],
    $skillsJson,
    $data['continent'],
    $data['country'],
    $data['state'],
    $data['urgency'],
    $data['selection-process'],
    $servicesJson,
    $data['additional-notes'],
    $data['pricing_breakdown']['job_type'],
    $data['pricing_breakdown']['experience'],
    $data['pricing_breakdown']['skills'],
    $data['pricing_breakdown']['location'],
    $data['pricing_breakdown']['urgency'],
    $data['pricing_breakdown']['service'],
    $data['pricing_breakdown']['total']
);

// Execute and respond
if ($stmt->execute()) {
    $request_id = $conn->insert_id;
    echo json_encode(['success' => true, 'request_id' => $request_id]);
} else {
    echo json_encode(['success' => false, 'error' => 'Execute failed: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>