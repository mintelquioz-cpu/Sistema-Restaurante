<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access, Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT");
header("Content-Type: application/json; charset=UTF-8");

require 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

// --- GET: Listar todas las mesas (Para la vista del Mesero) ---
if ($method == 'GET') {
    try {
        $sql = "SELECT * FROM mesas ORDER BY numero_mesa ASC";
        $stmt = $pdo->prepare($sql);
        $stmt->execute();
        $mesas = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(["success" => 1, "data" => $mesas]);
    } catch (PDOException $e) {
        echo json_encode(["success" => 0, "mensaje" => "Error: " . $e->getMessage()]);
    }
}

// --- POST: Crear mesa nueva (Para el Admin) ---
if ($method == 'POST') {
    $data = json_decode(file_get_contents("php://input"));
    if(isset($data->numero) && isset($data->capacidad)) {
        $sql = "INSERT INTO mesas (numero_mesa, capacidad, estado) VALUES (:num, :cap, 'Disponible')";
        $stmt = $pdo->prepare($sql);
        $stmt->bindParam(":num", $data->numero);
        $stmt->bindParam(":cap", $data->capacidad);
        
        if($stmt->execute()) {
            echo json_encode(["success" => 1, "mensaje" => "Mesa creada"]);
        } else {
            echo json_encode(["success" => 0, "mensaje" => "Error al crear mesa"]);
        }
    }
}
?>