<?php
$con=new mysqli("localhost","root","","orbit_lab",3306);
if($con->connect_error){
    die("connection failed: ".$con->connect_error());
}


?>