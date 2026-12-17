import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-xl rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-2 text-center text-3xl font-bold text-zinc-900">
          Examen II Parcial
        </h1>
        <p className="mb-8 text-center text-zinc-600">
          Visualización de Productos con Chart.js
        </p>

        <nav className="flex flex-col gap-4">
          <Link
            href="/promedioCategoria"
            className="block rounded-lg bg-blue-600 px-6 py-4 text-center text-lg font-semibold text-white transition hover:bg-blue-700"
          >
            Valor Promedio por Categoría (Gráfico Lineal)
          </Link>

          <Link
            href="/cantidadMarca"
            className="block rounded-lg bg-emerald-600 px-6 py-4 text-center text-lg font-semibold text-white transition hover:bg-emerald-700"
          >
            Cantidad de Productos por Marca (Gráfico de Pastel)
          </Link>
        </nav>
      </div>
    </main>
  );
}
