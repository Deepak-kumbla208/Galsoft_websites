<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Process form data
    $name = htmlspecialchars($_POST["name"] ?? "");
    $jobTitle = htmlspecialchars($_POST["jobTitle"] ?? "");
    $email = filter_var(trim($_POST["email"] ?? ""), FILTER_VALIDATE_EMAIL);
    $contact = htmlspecialchars($_POST["contact"] ?? "");
    $experience = htmlspecialchars($_POST["experience"] ?? "");
    $city = htmlspecialchars($_POST["city"] ?? "");

    // A validated address can't contain line breaks, so it can't inject extra mail headers.
    if ($email === false) {
        echo json_encode(["status" => "error", "message" => "Please enter a valid email address."]);
        exit;
    }

    // Send email (optional)
    $to = "info@galsofttech.com";  // Replace with your email
    $subject = "New Career Form Submission";
    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Content-Type: text/html\r\n";
    $message = "
    <html>
    <head>
        <title>Career Form Submission</title>
    </head>
    <body>
        <h2>New Submission</h2>
        <p><strong>Name:</strong> $name</p>
        <p><strong>Job Title:</strong> $jobTitle</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Contact:</strong> $contact</p>
        <p><strong>Experience:</strong> $experience years</p>
        <p><strong>City:</strong> $city</p>
    </body>
    </html>
    ";

    if (mail($to, $subject, $message, $headers)) {
        echo json_encode(["status" => "success", "message" => "Mail sent successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to send mail."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request."]);
}
?>