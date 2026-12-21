<?php
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST["name"] ?? "");
    $email = filter_var(trim($_POST["email"] ?? ""), FILTER_VALIDATE_EMAIL);
    $phone = htmlspecialchars($_POST["Phone"] ?? "");
    $organization = htmlspecialchars($_POST["organization"] ?? "");
    $place = htmlspecialchars($_POST["place"] ?? "");
    $service = htmlspecialchars($_POST["service"] ?? "");
    $message = nl2br(htmlspecialchars($_POST["message"] ?? ""));

    // A validated address can't contain line breaks, so it can't inject extra mail headers.
    if ($email === false) {
        echo json_encode(["status" => "error", "message" => "Please enter a valid email address."]);
        exit;
    }

    $to = "info@galsofttech.com"; // Change this to your email
    $subject = "New Contact Form Submission";
    $headers = "From: $email" . "\r\n" . "Reply-To: $email" . "\r\n" . "Content-Type: text/html; charset=UTF-8";

    $body = "
    <h2>Contact Form Submission</h2>
    <p><strong>Name:</strong> $name</p>
    <p><strong>Email:</strong> $email</p>
    <p><strong>Phone:</strong> $phone</p>
    <p><strong>Organization:</strong> $organization</p>
    <p><strong>Country:</strong> $place</p>
    <p><strong>Service:</strong> $service</p>
    <p><strong>Message:</strong><br>$message</p>
    ";

    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(["status" => "success", "message" => "Email sent successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to send email."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request."]);
}
?>
