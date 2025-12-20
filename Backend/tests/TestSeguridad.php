<?php
// api/tests/TestSeguridad.php
echo "<h2>Prueba Unitaria: Módulo de Seguridad</h2>";

// 1. Lógica a probar (Función de validación básica)
function validarCredenciales($usuario, $password) {
    if (empty($usuario) || empty($password)) {
        return "ERROR: Datos incompletos";
    }
    // Simulamos un usuario real de la BD
    if ($usuario === "mesero1" && $password === "1234") {
        return "ACCESO CONCEDIDO";
    }
    return "ACCESO DENEGADO";
}

// 2. Ejecución de Casos de Prueba

// Caso A: Datos vacíos
$caso1 = validarCredenciales("", "1234");
echo "Prueba 1 (Datos vacíos): " . ($caso1 === "ERROR: Datos incompletos" ? "✅ Pasó" : "❌ Falló") . "<br>";

// Caso B: Contraseña incorrecta
$caso2 = validarCredenciales("mesero1", "clave_falsa");
echo "Prueba 2 (Clave errónea): " . ($caso2 === "ACCESO DENEGADO" ? "✅ Pasó" : "❌ Falló") . "<br>";

// Caso C: Login Correcto
$caso3 = validarCredenciales("mesero1", "1234");
echo "Prueba 3 (Login correcto): " . ($caso3 === "ACCESO CONCEDIDO" ? "✅ Pasó" : "❌ Falló") . "<br>";
?>