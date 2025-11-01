import { useState, useEffect, useCallback } from 'react';
type ServiceFunction<T> = () => Promise<T>;

interface FetchState<T> {
  data?: T;
  isLoading: boolean;
  error?: string;
}

/**
 * Hook personalizado para cargar datos de una colección de Firestore.
 * @param serviceFunction La función del servicio que realiza la llamada a Firestore (ej. fetchStoryLibrary).
 */
export function useCollection<T>(serviceFunction: ServiceFunction<T>): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    isLoading: true,
  });

  const fetchData = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: undefined }));
    try {
      const result = await serviceFunction();

      setState((prev) => ({ ...prev, data: result, isLoading: false }));
    } catch (err: any) {
      console.error('Error fetching data:', err);
      setState((prev) => ({
        ...prev,
        error: 'Error al cargar los datos. Revisa la conexión.',
        isLoading: false,
      }));
    }
  }, [serviceFunction]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return state;
}
