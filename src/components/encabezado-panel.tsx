import Image from "next/image";
import { BotonSalir } from "@/components/boton-salir";
import { BotonTema } from "@/components/boton-tema";
import { obtenerSesion } from "@/lib/sesion";

// Barra superior común a todos los paneles: logo, quién está logueado,
// cambio de tema y cerrar sesión (antes repetido en cada HTML).
export async function EncabezadoPanel({ titulo, detalle }: { titulo: string; detalle?: string }) {
  const sesion = await obtenerSesion();

  return (
    <header className="bg-card/80 sticky top-0 z-10 border-b backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Image src="/logo.png" alt="Mr. John's" width={40} height={40} className="logo-tema rounded-md" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{titulo}</p>
          <p className="text-muted-foreground truncate text-xs">{detalle ?? sesion?.nombre}</p>
        </div>
        <BotonTema />
        {/* Botón de cliente: antes de salir guarda lo pendiente (conteo de stock). */}
        <BotonSalir />
      </div>
    </header>
  );
}
