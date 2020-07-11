<?php
require "../utils/connection.php";
require "../utils/token.php";

if (!isset($_COOKIE["auth_token"]) || !check_token($_COOKIE["auth_token"])) {
    http_response_code(401);
    die("Authorization needed");
} elseif (!isset($_GET["name"])) {
    http_response_code(400);
    die("name was not set");
}

$name = mb_convert_encoding($_GET["name"], "ISO-8859-1");

$sql = "DELETE FROM RESEPTIT_SIMPLE WHERE nimi='{$name}'";

if (mysqli_query($connection, $sql)) {
    echo "recipe removed successfully";
} else {
    http_response_code(500);
    echo "could not delete recipe";
}
?>