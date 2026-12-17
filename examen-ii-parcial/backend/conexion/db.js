const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'segundo_parcial',
    'root',
    '123456789', // Cambia por tu contraseña de MySQL o deja '' si no tienes
    {
        host: '127.0.0.1',
        port: 3306,
        dialect: 'mysql'
    }
);

sequelize.authenticate()
    .then(() => console.log('Conexión a MySQL exitosa'))
    .catch((err) => console.log('Error al conectar con MySQL: ' + err));

module.exports = sequelize;