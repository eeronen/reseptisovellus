<?php  require "utils/connection.php";
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$sql = "SELECT * FROM RESEPTIT_SIMPLE";
$result = mysqli_query($connection, $sql);

if (mysqli_num_rows($result) > 0) {
    $resultarray = array();
    while($row = mysqli_fetch_assoc($result)) {
        $resultarray[] = utf8_encode($row["json_data"]);
    }
    echo "[" . join(",", $resultarray) . "]";
} else {
    echo "[]";
}
?>