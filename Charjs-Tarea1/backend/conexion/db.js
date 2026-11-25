const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'segundo_parcial', // Nombre de la base de datos
    'root',            // Usuario de MySQL
    '123456789',                // Contraseña (vacío en Laragon por defecto)
    {
        host: 'localhost',
        port: 3306,
        dialect: 'mysql',
    }
);

sequelize.authenticate()
    .then(() => console.log('Conexión establecida con MySQL'))
    .catch((error) => console.error('Error de conexión:', error));

module.exports = sequelize;