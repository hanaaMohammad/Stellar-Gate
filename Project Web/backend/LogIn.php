<?php
session_start();
include("config.php");
if (isset($_POST["Log"])) {
    $username = trim($_POST["Name"]);
    $password = $_POST["Password"];
    $stmt = $con->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $user = $stmt->get_result()->fetch_assoc();
    if (!$user || !password_verify($password, $user["password"])) {
        // Older registrations stored plain text; upgrade it after a valid login.
        if (!$user || password_get_info($user["password"])["algo"] !== null || !hash_equals($user["password"], $password)) {
            echo "<script>alert('Wrong username or password'); location.href='../frontEnd/Html/Home.html';</script>";
            exit;
        }
        $hash = password_hash($password, PASSWORD_DEFAULT);
        $update = $con->prepare("UPDATE users SET password = ? WHERE id = ?");
        $update->bind_param("si", $hash, $user["id"]);
        $update->execute();
    }
    session_regenerate_id(true);
    $_SESSION["user_id"] = $user["id"];
    header("Location: ../frontEnd/Html/Home.html");
    exit;
}
header("Location: ../frontEnd/Html/Home.html");
