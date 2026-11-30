<?php
session_start();
header("Cache-Control: no-store");
header("Content-Type: application/json");
if (!isset($_SESSION["user_id"])) {
    http_response_code(401);
    echo json_encode(["error" => "Please log in"]);
    exit;
}
require "config.php";
$stmt = $con->prepare("SELECT username, email FROM users WHERE id = ?");
$stmt->bind_param("i", $_SESSION["user_id"]);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();
if (!$user) {
    http_response_code(401);
    echo json_encode(["error" => "Account not found"]);
    exit;
}
echo json_encode($user);
