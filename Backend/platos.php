<?php
// 1. Encabezados para permitir conexión con React
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access, Content-Type");
header("Access-Control-Allow-Methods: GET, POST");
header("Content-Type: application/json; charset=UTF-8");

// 2. Incluir la conexión a la base de datos
require 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

// --- MÉTODO GET: ENVIAR LISTA DE PLATOS A REACT ---
if ($method == 'GET') {
    try {
        // Seleccionamos COLUMNAS ESPECÍFICAS para que coincidan con tu Frontend
        $query = "SELECT id_plato, nombre_plato, descripcion, precio, id_categoria FROM platos";
        $stmt = $pdo->prepare($query);
        $stmt->execute();
        
        $platos = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Enviamos la respuesta JSON
        echo json_encode(["success" => 1, "data" => $platos]);
    } catch (PDOException $e) {
        echo json_encode(["success" => 0, "mensaje" => "Error BD: " . $e->getMessage()]);
    }
    exit; // Importante: terminar el script aquí
}

// --- MÉTODO POST: CREAR UN PLATO NUEVO (Para el Admin) ---
if ($method == 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if(isset($data->nombre) && isset($data->precio)) {
        try {
            $query = "INSERT INTO platos (nombre_plato, descripcion, precio, id_categoria, ingredientes) 
                      VALUES (:nombre, :desc, :precio, :cat, :ing)";
            
            $stmt = $pdo->prepare($query);
            
            $stmt->bindParam(":nombre", $data->nombre);
            $stmt->bindParam(":desc", $data->descripcion);
            $stmt->bindParam(":precio", $data->precio);
            $stmt->bindParam(":cat", $data->categoria);
            $stmt->bindParam(":ing", $data->ingredientes);

            if($stmt->execute()) {
                echo json_encode(["success" => 1, "mensaje" => "Plato creado exitosamente"]);
            } else {
                echo json_encode(["success" => 0, "mensaje" => "No se pudo guardar"]);
            }
        } catch (PDOException $e) {
            echo json_encode(["success" => 0, "mensaje" => "Error al insertar: " . $e->getMessage()]);
        }
    } else {
        echo json_encode(["success" => 0, "mensaje" => "Datos incompletos"]);
    }
}
?>