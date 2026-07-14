export type QueryParams = Record<string, string | number | boolean>;

// Contrato genérico para los recursos CRUD estándar de la API (DRF).
export interface CrudRepository<T, TInput> {
  list(params?: QueryParams): Promise<T[]>;
  getById(id: number): Promise<T>;
  create(input: TInput): Promise<T>;
  update(id: number, input: Partial<TInput>): Promise<T>;
  remove(id: number): Promise<void>;
}
