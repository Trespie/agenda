// code_samples/backend/models/User.js

/**
 * Representa a un usuario del sistema (Mesero o Administrador).
 * En una aplicación real, esto estaría conectado a un ORM como Sequelize o TypeORM.
 */
class User {
    constructor(userId, username, fullName, role) {
        this.userId = userId;
        this.username = username;
        this.fullName = fullName;
        this.role = role; // 'waiter' or 'admin'
    }

    /**
     * Simula la búsqueda de un usuario por su ID en la base de datos.
     * @param {number} userId - El ID del usuario a buscar.
     * @returns {User|null}
     */
    static findById(userId) {
        // Lógica de base de datos para buscar un usuario...
        // Ejemplo: return db.query('SELECT * FROM Users WHERE user_id = ?', [userId]);
        console.log(`Buscando usuario con ID: ${userId}`);
        // Se devuelve un objeto simulado para el ejemplo.
        if (userId === 1) {
            return new User(1, 'admin', 'Admin Principal', 'admin');
        }
        if (userId === 2) {
            return new User(2, 'mesero1', 'Juan Pérez', 'waiter');
        }
        return null;
    }
}

module.exports = User;
