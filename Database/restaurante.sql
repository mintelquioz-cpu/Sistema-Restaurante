SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

CREATE DATABASE IF NOT EXISTS `restaurante` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `restaurante`;

CREATE TABLE `categorias` (
  `id_categoria` int(11) NOT NULL,
  `nombre_categoria` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `categorias` (`id_categoria`, `nombre_categoria`) VALUES
(1, 'Entradas'),
(2, 'Platos Fuertes'),
(3, 'Bebidas'),
(4, 'Postres');

CREATE TABLE `detalle_pedido` (
  `id_detalle` int(11) NOT NULL,
  `id_pedido` int(11) NOT NULL,
  `id_plato` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `detalle_pedido` (`id_detalle`, `id_pedido`, `id_plato`, `cantidad`, `precio_unitario`) VALUES
(1, 1, 1, 1, 25000.00),
(2, 1, 3, 2, 8000.00),
(3, 2, 4, 1, 12000.00),
(4, 3, 1, 1, 25000.00),
(5, 3, 3, 1, 8000.00);

CREATE TABLE `mesas` (
  `id_mesa` int(11) NOT NULL,
  `numero_mesa` int(11) NOT NULL,
  `estado` enum('Libre','Ocupada') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `mesas` (`id_mesa`, `numero_mesa`, `estado`) VALUES
(1, 1, 'Ocupada'),
(2, 2, 'Libre'),
(3, 3, 'Libre'),
(4, 4, 'Ocupada');

CREATE TABLE `pagos` (
  `id_pago` int(11) NOT NULL,
  `id_pedido` int(11) NOT NULL,
  `monto_total` decimal(10,2) NOT NULL,
  `metodo_pago` enum('Efectivo','Digital') NOT NULL,
  `fecha_pago` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `pagos` (`id_pago`, `id_pedido`, `monto_total`, `metodo_pago`, `fecha_pago`) VALUES
(1, 2, 12000.00, 'Efectivo', '2025-12-15 14:15:00');

CREATE TABLE `pedidos` (
  `id_pedido` int(11) NOT NULL,
  `id_mesa` int(11) NOT NULL,
  `id_usuario_mesero` int(11) NOT NULL,
  `fecha_hora` datetime NOT NULL,
  `estado` enum('En cocina','Listo','Entregado') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `pedidos` (`id_pedido`, `id_mesa`, `id_usuario_mesero`, `fecha_hora`, `estado`) VALUES
(1, 4, 1, '2025-12-16 17:28:01', ''),
(2, 1, 5, '2025-12-15 13:30:00', ''),
(3, 1, 1, '2025-12-19 12:41:51', '');

CREATE TABLE `platos` (
  `id_plato` int(11) NOT NULL,
  `nombre_plato` varchar(150) NOT NULL,
  `descripcion` text NOT NULL,
  `ingredientes` text NOT NULL,
  `info_alergias` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `id_categoria` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `platos` (`id_plato`, `nombre_plato`, `descripcion`, `ingredientes`, `info_alergias`, `precio`, `id_categoria`) VALUES
(1, 'Ceviche Mixto', 'Ceviche de pescado y camarón', 'Pescado, camarón, limón, cebolla', 'Mariscos', 25000.00, 1),
(2, 'Arroz con Mariscos', 'Arroz salteado con mariscos', 'Arroz, camarones, calamares', 'Mariscos', 35000.00, 2),
(3, 'Limonada Natural', 'Bebida refrescante de limón', 'Limón, agua, azúcar', NULL, 8000.00, 3),
(4, 'Postre de Tres Leches', 'Bizcocho con crema', 'Leche, azúcar, harina', 'Lácteos', 12000.00, 4);

CREATE TABLE `plato_promocion` (
  `id_plato` int(11) NOT NULL,
  `id_promocion` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `plato_promocion` (`id_plato`, `id_promocion`) VALUES
(2, 1);

CREATE TABLE `promociones` (
  `id_promocion` int(11) NOT NULL,
  `nombre_promocion` varchar(100) NOT NULL,
  `descripcion` text NOT NULL,
  `descuento` decimal(5,2) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `promociones` (`id_promocion`, `nombre_promocion`, `descripcion`, `descuento`, `fecha_inicio`, `fecha_fin`) VALUES
(1, 'Promo Feliz', '10% de descuento en platos fuertes', 10.00, '2025-01-01', '2025-12-31');

CREATE TABLE `roles` (
  `id_rol` int(11) NOT NULL,
  `nombre_rol` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `roles` (`id_rol`, `nombre_rol`) VALUES
(1, 'Mesero'),
(2, 'Cocinero'),
(3, 'Cajero'),
(4, 'Administrador');

CREATE TABLE `usuarios` (
  `id_usuario` int(11) NOT NULL,
  `nombres` varchar(100) NOT NULL,
  `apellidos` varchar(100) NOT NULL,
  `cedula` varchar(20) NOT NULL,
  `fecha_nacimiento` date NOT NULL,
  `usuario` varchar(50) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `id_rol` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `usuarios` (`id_usuario`, `nombres`, `apellidos`, `cedula`, `fecha_nacimiento`, `usuario`, `contrasena`, `id_rol`) VALUES
(1, 'Juan', 'Pérez', '1001001001', '1995-05-10', 'mesero1', '1234', 1),
(2, 'Ana', 'Gómez', '1001001002', '1990-03-15', 'cocinero1', '1234', 2),
(3, 'Carlos', 'Ruiz', '1001001003', '1988-07-20', 'cajero1', '1234', 3),
(4, 'Laura', 'Martínez', '1001001004', '1992-11-05', 'admin1', '1234', 4),
(5, 'Juan', 'Pérez', '123456789', '2000-05-10', 'juanp', '12345', 1);


ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id_categoria`);

ALTER TABLE `detalle_pedido`
  ADD PRIMARY KEY (`id_detalle`),
  ADD KEY `id_pedido` (`id_pedido`),
  ADD KEY `id_plato` (`id_plato`);

ALTER TABLE `mesas`
  ADD PRIMARY KEY (`id_mesa`),
  ADD UNIQUE KEY `numero_mesa` (`numero_mesa`);

ALTER TABLE `pagos`
  ADD PRIMARY KEY (`id_pago`),
  ADD KEY `id_pedido` (`id_pedido`);

ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id_pedido`),
  ADD KEY `id_mesa` (`id_mesa`),
  ADD KEY `id_usuario_mesero` (`id_usuario_mesero`);

ALTER TABLE `platos`
  ADD PRIMARY KEY (`id_plato`),
  ADD KEY `id_categoria` (`id_categoria`);

ALTER TABLE `plato_promocion`
  ADD PRIMARY KEY (`id_plato`,`id_promocion`),
  ADD KEY `id_promocion` (`id_promocion`);

ALTER TABLE `promociones`
  ADD PRIMARY KEY (`id_promocion`);

ALTER TABLE `roles`
  ADD PRIMARY KEY (`id_rol`);

ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `cedula` (`cedula`),
  ADD UNIQUE KEY `usuario` (`usuario`),
  ADD KEY `id_rol` (`id_rol`);


ALTER TABLE `categorias`
  MODIFY `id_categoria` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

ALTER TABLE `detalle_pedido`
  MODIFY `id_detalle` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

ALTER TABLE `mesas`
  MODIFY `id_mesa` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

ALTER TABLE `pagos`
  MODIFY `id_pago` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

ALTER TABLE `pedidos`
  MODIFY `id_pedido` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

ALTER TABLE `platos`
  MODIFY `id_plato` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

ALTER TABLE `promociones`
  MODIFY `id_promocion` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

ALTER TABLE `roles`
  MODIFY `id_rol` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

ALTER TABLE `usuarios`
  MODIFY `id_usuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
SET FOREIGN_KEY_CHECKS=1;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
