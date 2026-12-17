'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { fetchCantidadMarca, CantidadMarca } from '../../Servicios/api';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const PALETA_COLORES = [
  'rgba(255, 99, 132, 0.75)',
  'rgba(54, 162, 235, 0.75)',
  'rgba(255, 206, 86, 0.75)',
  'rgba(75, 192, 192, 0.75)',
  'rgba(153, 102, 255, 0.75)',
  'rgba(255, 159, 64, 0.75)',
  'rgba(34, 197, 94, 0.75)',
  'rgba(236, 72, 153, 0.75)',
  'rgba(14, 165, 233, 0.75)',
  'rgba(168, 85, 247, 0.75)',
  'rgba(234, 179, 8, 0.75)',
  'rgba(239, 68, 68, 0.75)',
];

function generarColores(cantidad: number): { fondos: string[]; bordes: string[] } {
  const fondos: string[] = [];
  const bordes: string[] = [];

  for (let i = 0; i < cantidad; i++) {
    if (i < PALETA_COLORES.length) {
      fondos.push(PALETA_COLORES[i]);
      bordes.push(PALETA_COLORES[i].replace('0.75', '1'));
    } else {
      const tono = Math.round((i * 137.508) % 360);
      fondos.push(`hsla(${tono}, 70%, 55%, 0.75)`);
      bordes.push(`hsla(${tono}, 70%, 45%, 1)`);
    }
  }

  return { fondos, bordes };
}

export default function CantidadMarcaPage() {
  const [datos, setDatos] = useState<CantidadMarca[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setCargando(true);
        const respuesta = await fetchCantidadMarca();
        setDatos(respuesta);
        setError('');
      } catch (err) {
        console.error('Error al obtener la cantidad de productos por marca:', err);
        setError('No se pudieron cargar los datos. Verifica que el backend esté ejecutándose en http://localhost:5000.');
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  const { fondos, bordes } = generarColores(datos.length);

  const chartData = {
    labels: datos.map((item) => item.marca || 'Sin marca'),
    datasets: [
      {
        label: 'Cantidad de Productos',
        data: datos.map((item) => Number(item.cantidad_productos)),
        backgroundColor: fondos,
        borderColor: bordes,
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right' as const,
      },
      title: {
        display: true,
        text: 'Cantidad de Productos por Marca',
        font: {
          size: 18,
        },
      },
    },
  };

  return (
    <main className="min-h-screen bg-zinc-50 p-6 md:p-10">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow-md">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <h1 className="text-2xl font-bold text-zinc-800">
            Cantidad de Productos por Marca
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
          <div className="mx-auto max-w-xl">
            <Pie data={chartData} options={chartOptions} />
          </div>
        )}
      </div>
    </main>
  );
}
