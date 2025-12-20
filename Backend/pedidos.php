<?php
// htdocs/api/pedidos.php

// 1. CONFIGURACIÓN ROBUSTA DE CORS (Soluciona "Error de conexión")
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Authorization, Access-Control-Allow-Headers, Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers");
header("Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Manejo de solicitud preflight (OPTIONS)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}

require 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

// =================================================================================
// MÉTODO POST: CREAR PEDIDO
// =================================================================================
if ($method == 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (isset($data->tableNumber) && isset($data->waiter) && isset($data->items)) {
        try {
            $pdo->beginTransaction();

            // 1. Obtener ID de la mesa
            $stmtMesa = $pdo->prepare("SELECT id_mesa, estado FROM mesas WHERE numero_mesa = :num");
            $stmtMesa->bindParam(":num", $data->tableNumber);
            $stmtMesa->execute();
            $mesaDb = $stmtMesa->fetch(PDO::FETCH_ASSOC);
            
            if (!$mesaDb) {
                throw new Exception("La mesa número " . $data->tableNumber . " no existe.");
            }
            
            $idMesa = $mesaDb['id_mesa'];

            // 2. Insertar el Pedido
            $sqlPedido = "INSERT INTO pedidos (id_mesa, id_usuario_mesero, fecha_hora, estado) 
                          VALUES (:idmesa, :iduser, NOW(), 'En cocina')";
            
            $stmt = $pdo->prepare($sqlPedido);
            $stmt->bindParam(":idmesa", $idMesa);
            $stmt->bindParam(":iduser", $data->waiter);
            $stmt->execute();
            
            $idPedido = $pdo->lastInsertId(); // <--- Aquí capturamos el ID

            // 3. Insertar Detalles
            $sqlDetalle = "INSERT INTO detalle_pedido (id_pedido, id_plato, cantidad, precio_unitario) 
                           VALUES (:idped, :idplato, :cant, :precio)";
            $stmtDetalle = $pdo->prepare($sqlDetalle);

            foreach ($data->items as $item) {
                $stmtDetalle->bindParam(":idped", $idPedido);
                $stmtDetalle->bindParam(":idplato", $item->dishId);
                $stmtDetalle->bindParam(":cant", $item->quantity);
                $stmtDetalle->bindParam(":precio", $item->price);
                $stmtDetalle->execute();
            }

            // 4. Actualizar mesa a 'Ocupada'
            $stmtUpd = $pdo->prepare("UPDATE mesas SET estado = 'Ocupada' WHERE id_mesa = :idmesa");
            $stmtUpd->bindParam(":idmesa", $idMesa);
            $stmtUpd->execute();

            $pdo->commit();

            // RESPUESTA EXITOSA (Ahora incluye 'id_pedido' para el frontend)
            echo json_encode([
                "success" => 1, 
                "mensaje" => "Pedido creado correctamente",
                "id_pedido" => $idPedido // <--- ¡ESTO SOLUCIONA EL UNDEFINED!
            ]);

        } catch (Exception $e) {
            $pdo->rollBack();
            echo json_encode(["success" => 0, "mensaje" => "Error: " . $e->getMessage()]);
        }
    } else {
        echo json_encode(["success" => 0, "mensaje" => "Datos incompletos"]);
    }
}

// =================================================================================
// MÉTODO GET: LISTAR PEDIDOS
// =================================================================================
if ($method == 'GET') {
    try {
        $estado = isset($_GET['estado']) ? $_GET['estado'] : null;
        
        $sql = "SELECT p.id_pedido, p.fecha_hora as fecha, p.estado, 
                       m.numero_mesa, 
                       CONCAT(u.nombres, ' ', u.apellidos) as mesero
                FROM pedidos p
                JOIN mesas m ON p.id_mesa = m.id_mesa
                JOIN usuarios u ON p.id_usuario_mesero = u.id_usuario";
        
        if ($estado) {
            $sql .= " WHERE p.estado = :estado";
        }
        
        $sql .= " ORDER BY p.id_pedido DESC";

        $stmt = $pdo->prepare($sql);
        if ($estado) {
            $stmt->bindParam(":estado", $estado);
        }
        $stmt->execute();
        $pedidos = $stmt->fetchAll(PDO::FETCH_ASSOC);

        foreach ($pedidos as $key => $pedido) {
            $sqlDetalles = "SELECT d.cantidad, d.precio_unitario, pl.nombre_plato as nombre
                            FROM detalle_pedido d
                            JOIN platos pl ON d.id_plato = pl.id_plato
                            WHERE d.id_pedido = :id";
            
            $stmtDet = $pdo->prepare($sqlDetalles);
            $stmtDet->bindParam(":id", $pedido['id_pedido']);
            $stmtDet->execute();
            $items = $stmtDet->fetchAll(PDO::FETCH_ASSOC);
            
            $pedidos[$key]['items'] = $items;

            $totalCalculado = 0;
            foreach($items as $item) {
                $totalCalculado += ($item['precio_unitario'] * $item['cantidad']);
            }
            $pedidos[$key]['total'] = $totalCalculado;
        }

        echo json_encode(["success" => 1, "data" => $pedidos]);

    } catch (PDOException $e) {
        echo json_encode(["success" => 0, "mensaje" => "Error: " . $e->getMessage()]);
    }
}

// =================================================================================
// MÉTODO PUT: ACTUALIZAR ESTADO
// =================================================================================
if ($method == 'PUT') {
    $data = json_decode(file_get_contents("php://input"));

    if(isset($data->id_pedido) && isset($data->estado)) {
        try {
            $pdo->beginTransaction();

            $sql = "UPDATE pedidos SET estado = :estado WHERE id_pedido = :id";
            $stmt = $pdo->prepare($sql);
            $stmt->bindParam(":estado", $data->estado);
            $stmt->bindParam(":id", $data->id_pedido);
            
            if($stmt->execute()) {
                // Si el estado es "Entregado" o "Cancelado", liberamos la mesa
                if ($data->estado == 'Entregado' || $data->estado == 'Cancelado') {
                    $stmtMesa = $pdo->prepare("SELECT id_mesa FROM pedidos WHERE id_pedido = :id");
                    $stmtMesa->bindParam(":id", $data->id_pedido);
                    $stmtMesa->execute();
                    $pedidoInfo = $stmtMesa->fetch(PDO::FETCH_ASSOC);
                    
                    if ($pedidoInfo) {
                        $updateMesa = $pdo->prepare("UPDATE mesas SET estado = 'Libre' WHERE id_mesa = :idmesa");
                        $updateMesa->bindParam(":idmesa", $pedidoInfo['id_mesa']);
                        $updateMesa->execute();
                    }
                }
                $pdo->commit();
                echo json_encode(["success" => 1, "mensaje" => "Estado actualizado a " . $data->estado]);
            } else {
                $pdo->rollBack();
                echo json_encode(["success" => 0, "mensaje" => "No se pudo actualizar"]);
            }
        } catch (PDOException $e) {
            $pdo->rollBack();
            echo json_encode(["success" => 0, "mensaje" => "Error: " . $e->getMessage()]);
        }
    } else {
        echo json_encode(["success" => 0, "mensaje" => "Faltan datos"]);
    }
}
?>