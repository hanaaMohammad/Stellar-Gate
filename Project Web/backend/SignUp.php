<?php

session_start();
include("config.php");

if (isset($_POST["Sig"])) {

    $name = trim($_POST["userName"]);
    $email = trim($_POST["Email"]);
    $password = $_POST["Password"];
    $passwordConfirm = $_POST["PasswordConfirm"];

    if ($password != $passwordConfirm) {
        exit;
    }

    $check = $con->prepare("SELECT id FROM users WHERE email = ?");
    $check->bind_param("s", $email);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        exit;
    } else {

        $stmt = $con->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
        $hash = password_hash($password, PASSWORD_DEFAULT);
        $stmt->bind_param("sss", $name, $email, $hash);

        if ($stmt->execute()) {

            session_regenerate_id(true);
            $_SESSION["user_id"] = $con->insert_id;

            header("Location: ../frontEnd/Html/Home.html");
            exit;
        }
    }
}

?>
