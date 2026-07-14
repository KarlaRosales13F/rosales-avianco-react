import { useEffect, useState } from 'react';
import type { Vuelo } from '../../../domain/entities/Vuelo';
import { useCaseFactory } from '../../../infrastructure/factories/repository.factory';
import { VueloCard } from '../../components/VueloCard';
import { Spinner } from '../../components/Spinner';
import { getErrorMessage } from '../../utils/formatters';

export function VuelosPage() {
  const [vuelos, setVuelos] = useState<Vuelo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;

    useCaseFactory.getVuelosUseCase
      .execute()
      .then((data) => {
        if (!cancelado) setVuelos(data);
      })
      .catch((e: unknown) => {
        if (!cancelado) setError(getErrorMessage(e, 'No se pudieron cargar los vuelos'));
      })
      .finally(() => {
        if (!cancelado) setLoading(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-black">
        Todos los <span className="text-primary">vuelos</span>
      </h1>

      {loading && (
        <div className="mt-10 flex justify-center">
          <Spinner />
        </div>
      )}

      {error && (
        <p className="mt-6 rounded-lg border border-primary/40 bg-primary/10 p-4 text-sm text-primary-light">
          {error}
        </p>
      )}

      {!loading && !error && vuelos.length === 0 && (
        <p className="mt-6 text-gray-400">No hay vuelos registrados.</p>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {vuelos.map((vuelo) => (
          <VueloCard key={vuelo.id} vuelo={vuelo} />
        ))}
      </div>
    </div>
  );
}
