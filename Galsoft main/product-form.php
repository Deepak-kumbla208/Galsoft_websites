<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and get data
    $name = htmlspecialchars($_POST["name"] ?? "");
    $email = filter_var(trim($_POST["email"] ?? ""), FILTER_VALIDATE_EMAIL);
    $phone = htmlspecialchars($_POST["phone"] ?? "");
    $address = htmlspecialchars($_POST["address"] ?? "");
    $requirements = htmlspecialchars($_POST["requirements"] ?? "");

    // A validated address can't contain line breaks, so it can't inject extra mail headers.
    if ($email === false) {
        echo "Please enter a valid email address.";
        exit;
    }

    // Receiver email
    $to = "info@galsofttech.com"; // 🔁 Change this to your email
    $subject = "New Product Form Submission";

    // Email body
    $message = "
        Name: $name\n
        Email: $email\n
        Phone: $phone\n
        Address: $address\n
        Requirements:\n$requirements
    ";

    $headers = "From: $email";

    if (mail($to, $subject, $message, $headers)) {
        echo "Message sent successfully!";
    } else {
        echo "Message sending failed!";
    }
}
?>
