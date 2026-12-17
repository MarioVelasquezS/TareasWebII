'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { fetchPromedioCategoria, PromedioCategoria } from '../../Servicios/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function PromedioCategoriaPage() {
  const [datos, setDatos] = useState<PromedioCategoria[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setCargando(true);
        const respuesta = await fetchPromedioCategoria();
        setDatos(respuesta);
        setError('');
      } catch (err) {
        console.error('Error al obtener el promedio por categoría:', err);
        setError('No se pudieron cargar los datos. Verifica que el backend esté ejecutándose en http://localhost:5000.');
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  const chartData = {
    labels: datos.map((item) => item.categoria || 'Sin categoría'),
    datasets: [
      {
        label: 'Valor Promedio por Categoría',
        data: datos.map((item) => Number(item.valor_promedio)),
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        tension: 0.3,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Valor Promedio de Productos por Categoría',
        font: {
          size: 18,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Valor Promedio',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Categoría',
        },
      },
    },
  };

  return (
    <main className="min-h-screen bg-zinc-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow-md">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <h1 className="text-2xl font-bold text-zinc-800">
            Valor Promedio por Categoría
          </h1>
          <Link
            href="/"
            className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            Volver al Menú
          </Link>
        </div>

        {cargando && (
          <p className="py-12 text-center text-zinc-500">Cargando gráfica...</p>
        )}

        {!cargando && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-700">
            {error}
          </div>
        )}

        {!cargando && !error && datos.length === 0 && (
          <p className="py-12 text-center text-zinc-500">No hay datos disponibles para mostrar.</p>
        )}

        {!cargando && !error && datos.length > 0 && (
          <div className="w-full">
            <Line data={chartData} options={chartOptions} />
          </div>
        )}
      </div>
    </main>
  );
}
