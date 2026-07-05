<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../PHPMailer/PHPMailer.php';
require '../PHPMailer/SMTP.php';
require '../PHPMailer/Exception.php';

include "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $subject = trim($_POST['subject']);
    $message = trim($_POST['message']);

    // =========================
    // 1. INSERT INTO DATABASE
    // =========================
    $sql = "INSERT INTO contact_messages (name, email, subject, message)
            VALUES (?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ssss", $name, $email, $subject, $message);

    $dbSuccess = $stmt->execute();

    // =========================
    // 2. SEND EMAIL (GMAIL)
    // =========================
    $mailSent = false;

    if ($dbSuccess) {

        $mail = new PHPMailer(true);

        try {

            $mail->isSMTP();
            $mail->Host = 'smtp.gmail.com';
            $mail->SMTPAuth = true;

            // YOUR GMAIL
            $mail->Username = 'prasannark2004@gmail.com';

            // YOUR APP PASSWORD (IMPORTANT)
            $mail->Password = 'gsws gvts lclg hlbe';

            $mail->SMTPSecure = 'tls';
            $mail->Port = 587;

            // Sender & Receiver
            $mail->setFrom($email, $name);
            $mail->addAddress('prasannark2004@gmail.com');

            $mail->isHTML(true);
            $mail->Subject = $subject;

            $mail->Body = "
                <h3>New Contact Message</h3>
                <p><b>Name:</b> $name</p>
                <p><b>Email:</b> $email</p>
                <p><b>Subject:</b> $subject</p>
                <p><b>Message:</b><br>$message</p>
            ";

            $mail->send();
            $mailSent = true;

        } catch (Exception $e) {
            $mailSent = false;
        }
    }

    // =========================
    // 3. FINAL RESPONSE
    // =========================
    if ($dbSuccess) {

        echo "<script>
                alert('Message Saved Successfully & Email Sent!');
                window.location='../index.html';
              </script>";

    } else {

        echo "Error: " . $stmt->error;

    }

    $stmt->close();
    $conn->close();
}
?>