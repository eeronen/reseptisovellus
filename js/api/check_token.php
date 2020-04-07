<?php require "utils/connection.php";
header('Access-Control-Allow-Origin: *');

$token = $_POST["auth_token"];

$sql = "SELECT 1 FROM `AUTH_TOKENS` WHERE token = '{$token}'";
$result = mysqli_query($connection, $sql);

if (mysqli_num_rows($result) > 0) {
    echo "token valid";
} else {
    http_response_code(401);
    echo "invalid token";
}
?>
