<?php
session_start();
header("Cache-Control: no-store");
header("Content-Type: text/plain");
if (isset($_SESSION["user_id"])) {
    echo "yes";
} else {
    echo "no";
}
