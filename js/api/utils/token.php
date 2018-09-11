<?php
function create_token(){
    $token_lenght = 40;
    $token = "";
    $codeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    $codeAlphabet.= "abcdefghijklmnopqrstuvwxyz";
    $codeAlphabet.= "0123456789";
    $max = strlen($codeAlphabet); // edited

   for ($i=0; $i < $token_lenght + 1; $i++) {
       $token .= $codeAlphabet[random_int(0, $max-1)];
   }

   return $token;
}
?>