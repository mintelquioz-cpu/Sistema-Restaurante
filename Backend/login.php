<?php
// htdocs/api/login.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access, Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

require 'db.php'; // Usamos el mismo archivo de conexión del paso anterior

// 1. Recibir los datos JSON que envía React
$data = json_decode(file_get_contents("php://input"));

if(isset($data->usuario) && isset($data->contrasena)){
    
    $usuario = $data->usuario;
    $contrasena = $data->contrasena;

    try {
        // 2. Buscar el usuario en la DB
        // Usamos la columna 'usuario' que vi en tu imagen (marcada como UNIQUE)
        $query = "SELECT id_usuario, nombres, contrasena, id_rol FROM usuarios WHERE usuario = :usuario";
        $stmt = $pdo->prepare($query);
        $stmt->bindParam(":usuario", $usuario);
        $stmt->execute();

        if($stmt->rowCount() > 0){
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // 3. Verificar contraseña
            // NOTA: Si guardaste la contraseña como texto plano en phpMyAdmin, usa esto:
            if($contrasena === $row['contrasena']){
                
                // ¡Éxito! Devolvemos los datos del usuario (menos la contraseña)
                echo json_encode([
                    "success" => 1,
                    "mensaje" => "Login exitoso",
                    "user" => [
                        "id" => $row['id_usuario'],
                        "nombre" => $row['nombres'],
                        "rol" => $row['id_rol'] // Importante para saber a dónde redirigir
                    ]
                ]);
            } else {
                echo json_encode(["success" => 0, "mensaje" => "Contraseña incorrecta"]);
            }
        } else {
            echo json_encode(["success" => 0, "mensaje" => "Usuario no encontrado"]);
        }
    } catch(PDOException $e){
        echo json_encode(["success" => 0, "mensaje" => "Error de BD: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["success" => 0, "mensaje" => "Faltan datos"]);
}
?>