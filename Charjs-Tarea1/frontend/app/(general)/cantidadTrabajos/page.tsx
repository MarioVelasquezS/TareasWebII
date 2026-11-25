'use client'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { fetchCantidadJobs } from '../../Servicios/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function CantidadTrabajosPage() {
    const [charData, setCharData] = useState({
        labels: [] as string[],
        datasets: [{
            label: 'Cantidad de Trabajos',
            data: [] as number[],
            borderColor: 'rgba(75, 192, 192, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
        }]
    });

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' as const },
            title: { display: true, text: 'Cantidad de Empleados por Departamento y Puesto' },
        },
    };

    useEffect(() => {
        fetchCantidadJobs().then((data) => {
            const labels = data.map((item: any) => `Depto ${item.department_id} - ${item.job_id}`);
            const cantidad = data.map((item: any) => parseInt(item.total_count));

            setCharData({
                labels,
                datasets: [{
                    label: 'Cantidad de Trabajos',
                    data: cantidad,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                }]
            });
        });
    }, []);

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Cantidad de Trabajos por Departamento</h2>
            <div className="col-md-8 offset-md-2">
                <Line data={charData} options={options} />
            </div>
        </div>
    );
}