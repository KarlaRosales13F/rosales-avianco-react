import { useState, type ReactNode } from 'react';
import { Spinner } from './Spinner';

export interface Column<T> {
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  getRowId: (row: T) => number;
  loading?: boolean;
  pageSize?: number;
  emptyMessage?: string;
  actions?: (row: T) => ReactNode;
}

export function DataTable<T>({
  columns,
  data,
  getRowId,
  loading = false,
  pageSize = 8,
  emptyMessage = 'Sin registros',
  actions,
}: DataTableProps<T>) {
  const [page, setPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const paginaActual = Math.min(page, totalPages - 1);
  const filas = data.slice(paginaActual * pageSize, (paginaActual + 1) * pageSize);

  if (loading) {
    return (
      <div className="flex justify-center rounded-2xl border border-dark-border bg-dark-surface py-16">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-dark-border bg-dark-surface">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-dark-border text-xs uppercase tracking-wide text-gray-400">
              {columns.map((col) => (
                <th key={col.header} className={`px-4 py-3 font-semibold ${col.className ?? ''}`}>
                  {col.header}
                </th>
              ))}
              {actions && <th className="px-4 py-3 text-right font-semibold">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {filas.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="px-4 py-10 text-center text-gray-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
            {filas.map((fila) => (
              <tr
                key={getRowId(fila)}
                className="border-b border-dark-border/50 text-gray-200 transition-colors last:border-b-0 hover:bg-dark/50"
              >
                {columns.map((col) => (
                  <td key={col.header} className={`px-4 py-3 ${col.className ?? ''}`}>
                    {col.render(fila)}
                  </td>
                ))}
                {actions && (
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">{actions(fila)}</div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-dark-border px-4 py-3 text-sm text-gray-400">
          <span>
            Página {paginaActual + 1} de {totalPages} · {data.length} registros
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(paginaActual - 1)}
              disabled={paginaActual === 0}
              className="rounded-lg border border-dark-border px-3 py-1 transition-colors hover:border-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              onClick={() => setPage(paginaActual + 1)}
              disabled={paginaActual >= totalPages - 1}
              className="rounded-lg border border-dark-border px-3 py-1 transition-colors hover:border-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
