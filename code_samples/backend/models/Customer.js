// code_samples/backend/models/Customer.js

/**
 * Representa a un cliente.
 */
class Customer {
    constructor(customerId, phoneNumber, fullName, address = '', notes = '') {
        this.customerId = customerId;
        this.phoneNumber = phoneNumber;
        this.fullName = fullName;
        this.address = address;
        this.notes = notes;
    }

    /**
     * Simula la búsqueda de un cliente por su número de teléfono.
     * @param {string} phoneNumber - El teléfono del cliente.
     * @returns {Customer|null}
     */
    static findByPhoneNumber(phoneNumber) {
        // Lógica de base de datos...
        console.log(`Buscando cliente con teléfono: ${phoneNumber}`);
        // Se devuelve un objeto simulado si el cliente existe.
        if (phoneNumber === '555-1234') {
            return new Customer(1, '555-1234', 'Juan Cliente Frecuente', 'Calle Falsa 123');
        }
        return null;
    }

    /**
     * Simula la creación de un nuevo cliente.
     * @param {object} customerData - Datos del cliente { fullName, phoneNumber, address, notes }.
     * @returns {Customer}
     */
    static create(customerData) {
        // Lógica de base de datos para insertar un nuevo cliente...
        console.log('Creando nuevo cliente:', customerData);
        // Se devuelve una instancia simulada del nuevo cliente.
        const newId = Math.floor(Math.random() * 1000) + 1;
        return new Customer(newId, customerData.phoneNumber, customerData.fullName, customerData.address, customerData.notes);
    }
}

module.exports = Customer;
