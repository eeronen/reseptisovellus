<?php
require "../utils/connection.php";
require "../utils/token.php";

$isNewRecipe = TRUE;
if (isset($_GET["is_new"])) {
    $isNewRecipe = filter_var($_GET["is_new"], FILTER_VALIDATE_BOOLEAN);
}

if (!$isNewRecipe) {
    if (!isset($_COOKIE["auth_token"]) || !check_token($_COOKIE["auth_token"])) {
        http_response_code(401);
        die("Authorization needed for editing recipes");
    }
}

if (!isset($_POST["json_data"])) {
    http_response_code(400);
    die("json_data was not set");
} elseif (!isset($_POST["name"])) {
    http_response_code(400);
    die("name was not set");
}

$recipeJsonData = mb_convert_encoding($_POST["json_data"], "ISO-8859-1");
$recipeName = mb_convert_encoding($_POST["name"], "ISO-8859-1");

$sql;
if ($isNewRecipe) {
    $sql = "INSERT INTO RESEPTIT_SIMPLE (nimi, json_data) VALUES ('{$recipeName}', '{$recipeJsonData}')";
} else {
    $sql = "UPDATE RESEPTIT_SIMPLE SET nimi='{$recipeName}', json_data='{$recipeJsonData}' WHERE `nimi`='{$recipeName}'";
}

if (mysqli_query($connection, $sql)) {
    if ($isNewRecipe) {
        echo "recipe added successfully";
    } else {
        echo "recipe updated successfully";
    }
} else {
    http_response_code(500);
    if ($isNewRecipe) {
        echo "could not add to database";
    } else {
        echo "could not update recipe";
    }
}
?>