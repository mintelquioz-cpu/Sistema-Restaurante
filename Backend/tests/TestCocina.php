<?php
// api/tests/TestCocina.php
echo "<h2>Prueba Unitaria: Flujo de Cocina</h2>";

function puedeAvanzarEstado($estadoActual, $nuevoEstado) {
    // Regla: De 'En cocina' solo puede pasar a 'Listo'
    if ($estadoActual == 'En cocina' && $nuevoEstado == 'Entregado') {
        return false; // No puedes entregar algo crudo
    }
    if ($estadoActual == 'En cocina' && $nuevoEstado == 'Listo') {
        return true;
    }
    return false;
}

// Prueba: Intentar entregar un pedido que apenas está cocinándose
$resultado = puedeAvanzarEstado('En cocina', 'Entregado');

echo "Intento: Pasar de 'En cocina' directo a 'Entregado'<br>";
if ($resultado === false) {
    echo "<h3 style='color:green'>✅ PRUEBA EXITOSA: El sistema bloqueó el salto de estado ilegal.</h3>";
} else {
    echo "<h3 style='color:red'>❌ PRUEBA FALLIDA: El sistema permitió una acción lógica incorrecta.</h3>";
}
?>