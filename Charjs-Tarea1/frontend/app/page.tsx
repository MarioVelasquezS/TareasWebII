import Link from "next/link";

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4">
        <h1 className="text-center mb-4">Reportes Gráficos - Funciones de Agregación</h1>
        <p className="text-center text-muted mb-4">
          Selecciona una de las vistas para visualizar los resultados de las APIs:
        </p>

        <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
          <Link href="/sumasalario" className="btn btn-primary btn-lg">
            Suma Salario por Departamento
          </Link>

          <Link href="/cantidadTrabajos" className="btn btn-success btn-lg">
            Cantidad de Trabajos por Departamento
          </Link>

          <Link href="/maxsalario" className="btn btn-warning btn-lg">
            Salario Máximo por Departamento
          </Link>
        </div>
      </div>
    </div>
  );
}