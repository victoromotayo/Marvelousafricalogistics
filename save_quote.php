<?php
header('Content-Type: application/json');

// Database connection
$servername = "localhost";
$username = "Vickyvike";
$password = "@Victor.ng1";
$dbname = "staffing_requests";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => "Connection failed: " . $conn->connect_error]));
}

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

// Generate unique quote ID
$quoteId = 'QUOTE_' . uniqid();

// Prepare and bind
$stmt = $conn->prepare("INSERT INTO quotes (
    quote_id, company_name, company_address, company_email, contact_name, 
    phone_number, company_description, job_type, gender_preference,
    experience_level, core_skills, oil_gas_skills, maritime_skills,
    tech_skills, leadership_skills, location_continent, location_country,
    location_state, timeframe, services, additional_notes, total_amount,
    payment_status, created_at
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())");

// Process arrays to strings
$coreSkills = implode(', ', $data['coreSkills'] ?? []);
$oilGasSkills = implode(', ', $data['oilGasSkills'] ?? []);
$maritimeSkills = implode(', ', $data['maritimeSkills'] ?? []);
$techSkills = implode(', ', $data['techSkills'] ?? []);
$leadershipSkills = implode(', ', $data['leadershipSkills'] ?? []);
$services = implode(', ', $data['services'] ?? []);

$stmt->bind_param("sssssssssssssssssssssss",
    $quoteId,
    $data['companyName'],
    $data['companyAddress'],
    $data['companyEmail'],
    $data['contactName'],
    $data['phoneNumber'],
    $data['companyDescription'],
    $data['jobType'],
    $data['genderPreference'],
    $data['experienceLevel'],
    $coreSkills,
    $oilGasSkills,
    $maritimeSkills,
    $techSkills,
    $leadershipSkills,
    $data['locationContinent'],
    $data['locationCountry'],
    $data['locationState'],
    $data['timeframe'],
    $services,
    $data['additionalNotes'],
    $data['totalAmount'],
    $data['paymentStatus']
);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true,
        'message' => 'Quote saved successfully',
        'quoteId' => $quoteId
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Error saving quote: ' . $stmt->error
    ]);
}

$stmt->close();
$conn->close();
?>