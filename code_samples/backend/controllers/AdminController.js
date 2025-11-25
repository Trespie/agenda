// code_samples/backend/controllers/AdminController.js

const User = require('../models/User');

/**
 * Lógica para las operaciones exclusivas del Administrador.
 */
class AdminController {

    /**
     * Crea un nuevo usuario con rol de 'mesero'.
     * POST /admin/waiters
     */
    static createWaiter(waiterData, adminUser) {
        // 1. Verificar que quien realiza la acción es un administrador
        if (adminUser.role !== 'admin') {
            return { success: false, message: 'Acción no autorizada.' };
        }

        // 2. Lógica para crear el usuario en la base de datos
        // En una app real, aquí se hashearía la contraseña antes de guardarla.
        console.log(`Admin ${adminUser.username} está creando un nuevo mesero:`, waiterData);
        // const newUser = db.query('INSERT INTO Users ...', [waiterData]);

        // Simulación
        const newWaiter = new User(
            Math.floor(Math.random() * 100),
            waiterData.username,
            waiterData.fullName,
            'waiter'
        );

        return { success: true, user: newWaiter };
    }

    /**
     * Obtiene un reporte de pedidos del día.
     * GET /admin/reports/daily
     */
    static getDailyReport(adminUser) {
        if (adminUser.role !== 'admin') {
            return { success: false, message: 'Acción no autorizada.' };
        }

        console.log(`Admin ${adminUser.username} está solicitando el reporte diario.`);
        // Lógica para consultar la base de datos:
        // SELECT u.full_name, COUNT(o.order_id) as delivered_orders
        // FROM Orders o
        // JOIN Users u ON o.user_id = u.user_id
        // WHERE o.status = 'Delivered' AND DATE(o.updated_at) = CURDATE()
        // GROUP BY u.user_id;

        // Simulación del resultado del reporte
        const report = {
            date: new Date().toISOString().slice(0, 10),
            ordersDelivered: 25,
            performance: [
                { waiter: 'Juan Pérez', deliveredCount: 15 },
                { waiter: 'Ana García', deliveredCount: 10 }
            ]
        };

        return { success: true, report };
    }
}


// --- Ejemplo de uso ---
console.log('--- Caso de Uso 4: Admin crea un nuevo mesero ---');
const admin = User.findById(1); // Usuario Admin
const newWaiterData = {
    username: 'mesero_nuevo',
    fullName: 'Ana García',
    password: 'password_seguro' // En la realidad, esto sería un hash
};
AdminController.createWaiter(newWaiterData, admin);

console.log('\\n--- Caso de Uso 5: Admin solicita reporte diario ---');
AdminController.getDailyReport(admin);
