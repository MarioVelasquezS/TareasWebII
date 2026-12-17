const { DataTypes } = require('sequelize');
const sequelize = require('../conexion/db');

const Producto = sequelize.define('product_v6', {
    partNumber: {
        type: DataTypes.TEXT,
        primaryKey: true
    },
    'category.code': {
        type: DataTypes.TEXT
    },
    'brand.code': {
        type: DataTypes.TEXT
    },
    value: {
        type: DataTypes.DOUBLE
    }
}, {
    tableName: 'product_v6',
    timestamps: false
});

module.exports = Producto;