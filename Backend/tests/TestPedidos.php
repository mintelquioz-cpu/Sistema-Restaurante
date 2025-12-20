<?php
// api/tests/TestPedidos.php
echo "<h2>Prueba Unitaria: Módulo de Pedidos</h2>";

// 1. Lógica a probar
function calcularTotalOrden($items) {
    $total = 0;
    foreach ($items as $item) {
        $total += $item['precio'] * $item['cantidad'];
    }
    return $total;
}

// 2. Datos de Prueba (Escenario: 2 Hamburguesas y 1 Gaseosa)
$itemsPrueba = [
    ['id' => 1, 'nombre' => 'Ceviche', 'precio' => 25000, 'cantidad' => 2], // 50.000
    ['id' => 3, 'nombre' => 'Limonada', 'precio' => 8000, 'cantidad' => 1]  // 8.000
];

// 3. Ejecución y Validación
$resultadoEsperado = 58000;
$resultadoObtenido = calcularTotalOrden($itemsPrueba);

echo "Items: 2 Ceviches (25.000 c/u) + 1 Limonada (8.000)<br>";
echo "Esperado: $resultadoEsperado <br>";
echo "Obtenido: $resultadoObtenido <br><br>";

if ($resultadoObtenido === $resultadoEsperado) {
    echo "<h3 style='color:green'>✅ PRUEBA EXITOSA: El cálculo es correcto.</h3>";
} else {
    echo "<h3 style='color:red'>❌ PRUEBA FALLIDA: Error en la matemática.</h3>";
}
?>