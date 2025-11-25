// code_samples/backend/controllers/OrderController.js

const Order = require('../models/Order');
const Customer = require('../models/Customer');
const User = require('../models/User'); // Asumimos que el usuario está autenticado

/**
 * Lógica para gestionar las operaciones de Pedidos.
 * En una aplicación Express, cada método recibiría (req, res).
 */
class OrderController {

    /**
     * Crea un nuevo pedido.
     * Busca un cliente por teléfono; si no existe, lo crea.
     * POST /orders
     */
    static createOrder(orderData, creatingUser) {
        const { customerInfo, orderDetails } = orderData;

        // 1. Validar que el usuario tiene permisos para crear
        if (!creatingUser || !['waiter', 'admin'].includes(creatingUser.role)) {
            return { success: false, message: 'Usuario inválido o sin permisos para crear pedidos.' };
        }

        // 2. Buscar o crear al cliente
        let customer = Customer.findByPhoneNumber(customerInfo.phoneNumber);
        if (!customer) {
            customer = Customer.create(customerInfo);
        }

        // 3. Crear el pedido
        const newOrder = Order.create({
            customer: customer, // Pasar objeto completo
            user: creatingUser, // Pasar objeto completo
            orderDetails: orderDetails
        });

        console.log(`Pedido creado exitosamente con ID ${newOrder.orderId} y PIN ${newOrder.deliveryPin}`);
        return { success: true, order: newOrder };
    }

    /**
     * Actualiza el estado de un pedido.
     * PUT /orders/{id}/status
     */
    static updateOrderStatus(orderId, newStatus, operatingUser) {
        // 1. Validar que el usuario tiene permisos
        if (!operatingUser || !['waiter', 'admin'].includes(operatingUser.role)) {
            return { success: false, message: 'Acción no autorizada.' };
        }

        const order = Order.findById(orderId);
        if (!order) {
            return { success: false, message: 'Pedido no encontrado.' };
        }

        order.updateStatus(newStatus);

        return { success: true, order };
    }

    /**
     * Verifica la entrega de un pedido mediante el PIN.
     * POST /orders/{id}/verify-delivery
     */
    static verifyDelivery(orderId, pin, operatingUser) {
        // 1. Validar que el usuario tiene permisos
        if (!operatingUser || !['waiter', 'admin'].includes(operatingUser.role)) {
            return { success: false, message: 'Acción no autorizada.' };
        }

        const order = Order.findById(orderId);
        if (!order) {
            return { success: false, message: 'Pedido no encontrado.' };
        }

        if (order.status !== 'Ready to Deliver') {
            return { success: false, message: `El pedido no está listo para entrega (estado actual: ${order.status}).` };
        }

        if (order.verifyPin(pin)) {
            order.updateStatus('Delivered');
            return { success: true, message: 'Entrega verificada exitosamente.' };
        } else {
            return { success: false, message: 'PIN incorrecto.' };
        }
    }
}

// --- Ejemplo de uso ---
console.log('--- Caso de Uso 1: Mesero crea un nuevo pedido ---');
const waiterUser = User.findById(2); // Mesero Juan Pérez
const newOrderData = {
    customerInfo: {
        phoneNumber: '555-9876',
        fullName: 'Nuevo Cliente',
        address: 'Av. Siempreviva 742'
    },
    orderDetails: '2 Tacos al Pastor, 1 Horchata'
};
OrderController.createOrder(newOrderData, waiterUser);

console.log('\\n--- Caso de Uso 2: Admin actualiza estado de un pedido ---');
const adminUser = User.findById(1); // Admin
OrderController.updateOrderStatus(1, 'Ready to Deliver', adminUser);

console.log('\\n--- Caso de Uso 3: Mesero verifica entrega con PIN correcto ---');
// Asumimos que el pedido 1 existe y su PIN es '1234'
OrderController.verifyDelivery(1, '1234', waiterUser);

console.log('\\n--- Caso de Uso 4: Mesero verifica entrega con PIN incorrecto ---');
OrderController.verifyDelivery(1, '9999', waiterUser);
