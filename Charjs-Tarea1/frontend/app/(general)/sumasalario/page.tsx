'use client'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { fetchSumaSalario } from '../../Servicios/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function SumaSalarioPage() {
    const [charData, setCharData] = useState({
        labels: [] as string[],
        datasets: [{
            label: 'Suma de Salarios',
            data: [] as number[],
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
        }]
    });

    const options = {
        indexAxis: 'y' as const,
        responsive: true,
        plugins: {
            legend: { position: 'top' as const },
            title: { display: true, text: 'Suma de Salario por Departamento' },
        },
    };

    useEffect(() => {
        fetchSumaSalario().then((data) => {
            const labels = data.map((item: any) => `Depto ${item.department_id}`);
            const salario = data.map((item: any) => parseFloat(item.total_salario));

            setCharData({
                labels,
                datasets: [{
                    label: 'Suma de Salarios',
                    data: salario,
                    backgroundColor: 'rgba(54, 162, 235, 0.5)',
                }]
            });
        });
    }, []);

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Suma de Salario por Departamento</h2>
            <div className="col-md-8 offset-md-2">
                <Bar data={charData} options={options} />
            </div>
        </div>
    );
}