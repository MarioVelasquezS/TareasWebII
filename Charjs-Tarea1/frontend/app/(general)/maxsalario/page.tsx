'use client'
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';
import React, { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { fetchMaxSalario } from '../../Servicios/api';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function MaxSalarioPage() {
    const [deptoId, setDeptoId] = useState<string>('50');
    const [charData, setCharData] = useState({
        labels: [] as string[],
        datasets: [{
            label: 'Salario Máximo',
            data: [] as number[],
            backgroundColor: ['rgba(255, 159, 64, 0.6)'],
        }]
    });

    useEffect(() => {
        if (!deptoId) return;
        fetchMaxSalario(deptoId)
            .then((data) => {
                const labels = data.map((item: any) => `Departamento ${item.department_id}`);
                const maxSal = data.map((item: any) => parseFloat(item.max_salary));

                setCharData({
                    labels,
                    datasets: [{
                        label: 'Salario Máximo',
                        data: maxSal,
                        backgroundColor: ['rgba(255, 159, 64, 0.6)'],
                    }]
                });
            })
            .catch(() => {
                setCharData({
                    labels: ['Sin datos para este departamento'],
                    datasets: [{ label: 'Salario Máximo', data: [0], backgroundColor: ['rgba(201, 203, 207, 0.6)'] }]
                });
            });
    }, [deptoId]);

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Salario Máximo por Departamento</h2>
            <div className="col-md-4 offset-md-4 mb-4">
                <label className="form-label fw-bold">ID de Departamento (ej. 50, 60, 80, 90):</label>
                <input
                    type="number"
                    className="form-control"
                    value={deptoId}
                    onChange={(e) => setDeptoId(e.target.value)}
                />
            </div>
            <div className="col-md-5 mx-auto">
                <Doughnut data={charData} />
            </div>
        </div>
    );
}