<?php  require "utils/connection.php";
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$sql = "SELECT * FROM RESEPTIT_SIMPLE";
$result = mysqli_query($connection, $sql);

/* 
 * TODO: I know this is absolutely sacrilegious. But in my defence,
 * I used to have a nice node.js backend that returned json objects
 * And then all of the suddent I had to change to SQL+PHP rather quickly
 * and this was the quickes and easiest way to make it work.
 * Maybe some day I will make the recipes to live in a proper database
 * with properway to access it.
 */
if (mysqli_num_rows($result) > 0) {
    $resultarray = array();
    while($row = mysqli_fetch_assoc($result)) {
        $result_row = json_decode(utf8_encode($row["json_data"]));
        $result_row->picture = $row["kuva"];
        $resultarray[] = $result_row;
    }
    echo json_encode($resultarray);
} else {
    echo "[]";
}
?>