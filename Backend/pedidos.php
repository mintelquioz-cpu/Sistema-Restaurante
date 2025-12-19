<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access, Content-Type");
header("Access-Control-Allow-Methods: GET, POST");
header("Content-Type: application/json; charset=UTF-8");

require 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

// --- POST: CREAR UN NUEVO PEDIDO ---
if ($method == 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if(isset($data->tableNumber) && isset($data->waiter) && isset($data->items)) {
        try {
            $pdo->beginTransaction(); // Iniciamos transacción (todo o nada)

            // 1. Insertar en la tabla 'pedidos'
            $sqlPedido = "INSERT INTO pedidos (id_mesa, id_usuario_mesero, fecha_hora, estado) 
                          VALUES (:mesa, :mesero, NOW(), 'pendiente')";
            $stmt = $pdo->prepare($sqlPedido);
            $stmt->bindParam(":mesa", $data->tableNumber);
            $stmt->bindParam(":mesero", $data->waiter);
            
            if($stmt->execute()) {
                $idPedido = $pdo->lastInsertId(); // Obtenemos el ID generado

                // 2. Insertar los detalles en 'detalle_pedido'
                $sqlDetalle = "INSERT INTO detalle_pedido (id_pedido, id_plato, cantidad, precio_unitario) 
                               VALUES (:id_ped, :id_plato, :cant, :precio)";
                $stmtDetalle = $pdo->prepare($sqlDetalle);

                foreach($data->items as $item) {
                    $stmtDetalle->bindParam(":id_ped", $idPedido);
                    $stmtDetalle->bindParam(":id_plato", $item->dishId); // Asegúrate de enviar el ID real
                    $stmtDetalle->bindParam(":cant", $item->quantity);
                    $stmtDetalle->bindParam(":precio", $item->price);
                    $stmtDetalle->execute();
                }

                // 3. Actualizar estado de la mesa a 'Ocupada'
                $sqlMesa = "UPDATE mesas SET estado = 'Ocupada' WHERE numero_mesa = :mesa";
                $stmtMesa = $pdo->prepare($sqlMesa);
                $stmtMesa->bindParam(":mesa", $data->tableNumber);
                $stmtMesa->execute();

                $pdo->commit(); // Guardamos todo
                echo json_encode(["success" => 1, "mensaje" => "Pedido #$idPedido creado", "id" => $idPedido]);
            } else {
                $pdo->rollBack();
                echo json_encode(["success" => 0, "mensaje" => "Error al crear cabecera del pedido"]);
            }
        } catch (Exception $e) {
            $pdo->rollBack(); // Deshacer cambios si hay error
            echo json_encode(["success" => 0, "mensaje" => "Error: " . $e->getMessage()]);
        }
    } else {
        echo json_encode(["success" => 0, "mensaje" => "Datos incompletos"]);
    }
}

// --- GET: OBTENER PEDIDOS ACTIVOS ---
if ($method == 'GET') {
    try {
        // Traemos pedidos pendientes con sus detalles
        $sql = "SELECT p.id_pedido, p.id_mesa, p.estado, p.fecha_hora, u.nombres as mesero 
                FROM pedidos p
                JOIN usuarios u ON p.id_usuario_mesero = u.id_usuario
                WHERE p.estado != 'pagado' AND p.estado != 'cancelado'
                ORDER BY p.fecha_hora DESC";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute();
        $pedidos = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => 1, "data" => $pedidos]);
    } catch (PDOException $e) {
        echo json_encode(["success" => 0, "mensaje" => "Error: " . $e->getMessage()]);
    }
}
?>