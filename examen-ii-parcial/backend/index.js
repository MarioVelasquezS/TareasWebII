const express = require('express');
const cors = require('cors');
const sequelize = require('./conexion/db');
const Producto = require('./modelos/Producto');

const app = express();
app.use(express.json());
app.use(cors());


app.get('/promedio-por-categoria', async (req, resp) => {
    try {
        const result = await Producto.findAll({
            attributes: [
                [sequelize.literal('`category.code`'), 'categoria'],
                [sequelize.fn('AVG', sequelize.col('value')), 'valor_promedio']
            ],
            group: [sequelize.literal('`category.code`')],
            raw: true
        });

        if (result.length > 0) {
            resp.status(200).json(result);
        } else {
            resp.status(400).json({ mensaje: 'No hay datos' });
        }
    } catch (error) {
        resp.status(500).json({ mensaje: 'Ocurrio un error: ' + error });
    }
});


app.get('/cantidad-por-marca', async (req, resp) => {
    try {
        const result = await Producto.findAll({
            attributes: [
                [sequelize.literal('`brand.code`'), 'marca'],
                [sequelize.fn('COUNT', sequelize.col('*')), 'cantidad_productos']
            ],
            group: [sequelize.literal('`brand.code`')],
            raw: true
        });

        if (result.length > 0) {
            resp.status(200).json(result);
        } else {
            resp.status(400).json({ mensaje: 'No hay datos' });
        }
    } catch (error) {
        resp.status(500).json({ mensaje: 'Ocurrio un error: ' + error });
    }
});

app.listen(5000, () => {
    console.log('Ejecutando backend en puerto 5000');
});