-- Modelo de Base de Datos para la aplicación de Gestión de Pedidos
-- Arquitecto: Jules

-- Tabla para gestionar los usuarios del sistema (Meseros y Administradores)
CREATE TABLE Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- Siempre almacenar contraseñas hasheadas
    full_name VARCHAR(100) NOT NULL,
    role ENUM('waiter', 'admin') NOT NULL DEFAULT 'waiter',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla para almacenar la información de los clientes
CREATE TABLE Customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    phone_number VARCHAR(20) NOT NULL UNIQUE, -- Clave única para buscar clientes
    full_name VARCHAR(100) NOT NULL,
    address TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla principal para gestionar los pedidos
CREATE TABLE Orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    user_id INT NOT NULL, -- El mesero que tomó el pedido
    order_details TEXT NOT NULL, -- Campo de texto libre para los productos
    status ENUM(
        'Captured',      -- Recién creado por el mesero
        'Verified',      -- Validado por el administrador
        'Ready to Deliver', -- Listo para que el cliente lo recoja
        'Delivered',     -- Entregado tras verificar PIN
        'Cancelled',     -- Cancelado por un administrador
        'Not Picked Up'  -- No recogido por el cliente
    ) NOT NULL DEFAULT 'Captured',
    delivery_pin VARCHAR(4) NOT NULL, -- PIN único de 4 dígitos para la entrega
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    -- Relaciones (Foreign Keys)
    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Índices para optimizar las búsquedas frecuentes
CREATE INDEX idx_orders_status ON Orders(status);
CREATE INDEX idx_orders_customer_id ON Orders(customer_id);
CREATE INDEX idx_orders_user_id ON Orders(user_id);

-- Ejemplo de inserción de un usuario administrador inicial
INSERT INTO Users (username, password_hash, full_name, role)
VALUES ('admin', 'hash_de_contraseña_segura', 'Administrador Principal', 'admin');
