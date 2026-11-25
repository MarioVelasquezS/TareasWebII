const express = require('express');
const cors = require('cors');
const Employees = require('./modelos/Employees');
const sequelize = require('./conexion/db');

const app = express();

app.use(cors());
app.use(express.json());

// 1. Suma de salario por departamento (SUM)
app.get('/sum-salary-by-depto', async (req, resp) => {
    try {
        const result = await Employees.findAll({
            attributes: [
                'department_id',
                [sequelize.fn('SUM', sequelize.col('SALARY')), 'total_salario'],
            ],
            group: ['department_id'],
        });

        if (result.length > 0) {
            resp.status(200).json(result);
        } else {
            resp.status(400).json({ mensaje: 'No hay data' });
        }
    } catch (error) {
        resp.status(500).json({ mensaje: 'Ocurrio un error: ' + error });
    }
});

// 2. Cantidad de trabajos por departamento y puesto (COUNT)
app.get('/count-by-deparment-job', async (req, resp) => {
    try {
        const result = await Employees.findAll({
            attributes: [
                'department_id',
                'job_id',
                [sequelize.fn('COUNT', sequelize.col('*')), 'total_count'],
            ],
            group: ['department_id', 'job_id'],
        });

        if (result.length > 0) {
            resp.status(200).json(result);
        } else {
            resp.status(400).json({ mensaje: 'No hay data' });
        }
    } catch (error) {
        resp.status(500).json({ mensaje: 'Ocurrio un error: ' + error });
    }
});

// 3. Salario máximo por departamento (MAX)
app.get('/max-salary-by-deparment/:deparmentId', async (req, resp) => {
    try {
        const result = await Employees.findAll({
            attributes: [
                'department_id',
                [sequelize.fn('MAX', sequelize.col('SALARY')), 'max_salary'],
            ],
            where: { department_id: req.params.deparmentId },
            group: ['department_id'],
        });

        if (result.length > 0) {
            resp.status(200).json(result);
        } else {
            resp.status(400).json({ mensaje: 'No hay data' });
        }
    } catch (error) {
        resp.status(500).json({ mensaje: 'Ocurrio un error: ' + error });
    }
});

app.listen(5000, () => {
    console.log('Ejecutando backend en http://localhost:5000');
});