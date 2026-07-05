<?php

$servername = "localhost";
$username = "root";
$password = "";
$database = "portfolio";

// If your MySQL uses port 3307, change it to 3307.
// Otherwise leave it as 3306.
$port = 3307;

$conn = new mysqli($servername, $username, $password, $database, $port);

if ($conn->connect_error) {
    die("Connection Failed: " . $conn->connect_error);
}

?>