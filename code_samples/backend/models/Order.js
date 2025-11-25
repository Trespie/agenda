// code_samples/backend/models/Order.js

const Customer = require('./Customer');
const User = require('./User');

/**
 * Representa un pedido en el sistema.
 */
class Order {
    constructor(orderId, customer, user, orderDetails, status, deliveryPin) {
        this.orderId = orderId;
        this.customer = customer; // Instancia de la clase Customer
        this.user = user;         // Instancia de la clase User
        this.orderDetails = orderDetails;
        this.status = status;     // 'Captured', 'Verified', etc.
        this.deliveryPin = deliveryPin;
        this.createdAt = new Date();
    }

    /**
     * Genera un PIN aleatorio de 4 dígitos.
     * @returns {string}
     */
    static generatePin() {
        return Math.floor(1000 + Math.random() * 9000).toString();
    }

    /**
     * Simula la creación de un nuevo pedido en la base de datos.
     * @param {object} orderData - Datos del pedido, incluyendo los objetos customer y user.
     * @returns {Order}
     */
    static create(orderData) {
        const { customer, user, orderDetails } = orderData;
        console.log('Creando nuevo pedido...');

        if (!customer || !user) {
            throw new Error('El objeto Cliente o Usuario es inválido.');
        }

        const newId = Math.floor(Math.random() * 10000) + 1;
        const pin = this.generatePin();
        const newOrder = new Order(newId, customer, user, orderDetails, 'Captured', pin);

        console.log(`Pedido ${newId} creado con PIN: ${pin}`);
        return newOrder;
    }

    /**
     * Simula la búsqueda de un pedido por su ID.
     * @param {number} orderId
     * @returns {Order|null}
     */
    static findById(orderId) {
        console.log(`Buscando pedido con ID: ${orderId}`);
        if (orderId === 1) {
            const customer = new Customer(1, '555-1234', 'Juan Cliente Frecuente');
            const user = new User(2, 'mesero1', 'Juan Pérez', 'waiter');
            return new Order(1, customer, user, '1 Pizza, 1 Refresco', 'Ready to Deliver', '1234');
        }
        return null;
    }

    /**
     * Cambia el estado del pedido.
     * @param {string} newStatus
     */
    updateStatus(newStatus) {
        // En una app real, aquí habría lógica para validar transiciones de estado.
        console.log(`Cambiando estado del pedido ${this.orderId} de ${this.status} a ${newStatus}`);
        this.status = newStatus;
        // Lógica para guardar en DB...
    }

    /**
     * Verifica si el PIN proporcionado es correcto.
     * @param {string} pinAttempt
     * @returns {boolean}
     */
    verifyPin(pinAttempt) {
        return this.deliveryPin === pinAttempt;
    }
}

module.exports = Order;
