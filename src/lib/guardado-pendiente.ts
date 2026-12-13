// Registro de guardados pendientes de la pantalla (por ahora, el conteo de
// stock). Antes de cerrar sesión se llama a guardarTodoAntesDeSalir() para
// que nada quede sin mandar al servidor mientras la sesión sigue viva.

type Guardado = () => Promise<boolean>;

const pendientes = new Set<Guardado>();

/** Registra una función que guarda lo pendiente. Devuelve la función para desregistrarla. */
export function registrarGuardado(fn: Guardado) {
  pendientes.add(fn);
  return () => {
    pendientes.delete(fn);
  };
}

/** Guarda todo lo pendiente. Devuelve true si todo quedó confirmado por el servidor. */
export async function guardarTodoAntesDeSalir(): Promise<boolean> {
  const resultados = await Promise.allSettled([...pendientes].map((fn) => fn()));
  return resultados.every((r) => r.status === "fulfilled" && r.value);
}
