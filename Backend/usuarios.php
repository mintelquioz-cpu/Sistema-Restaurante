<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access, Content-Type");
header("Access-Control-Allow-Methods: GET, POST");
header("Content-Type: application/json; charset=UTF-8");

require 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

// --- GET: Listar empleados (Para el Admin Dashboard) ---
if ($method == 'GET') {
    $sql = "SELECT id_usuario, nombres, email, rol, fecha_registro FROM usuarios";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    echo json_encode(["success" => 1, "data" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
}

// --- POST: Registrar nuevo empleado ---
if ($method == 'POST') {
    $data = json_decode(file_get_contents("php://input"));
    
    if(isset($data->nombres) && isset($data->email) && isset($data->password) && isset($data->rol)) {
        // Verificar si el email ya existe
        $check = $pdo->prepare("SELECT id_usuario FROM usuarios WHERE email = :email");
        $check->bindParam(":email", $data->email);
        $check->execute();
        
        if($check->rowCount() > 0) {
            echo json_encode(["success" => 0, "mensaje" => "El email ya está registrado"]);
        } else {
            $sql = "INSERT INTO usuarios (nombres, email, password, rol) VALUES (:nom, :email, :pass, :rol)";
            $stmt = $pdo->prepare($sql);
            $stmt->bindParam(":nom", $data->nombres);
            $stmt->bindParam(":email", $data->email);
            $stmt->bindParam(":pass", $data->password); // Recuerda: idealmente usar password_hash()
            $stmt->bindParam(":rol", $data->rol);
            
            if($stmt->execute()) {
                echo json_encode(["success" => 1, "mensaje" => "Usuario registrado exitosamente"]);
            } else {
                echo json_encode(["success" => 0, "mensaje" => "Error al registrar"]);
            }
        }
    }
}
?>