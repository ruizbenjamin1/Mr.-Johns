"use client";

import { useState } from "react";
import { Loader2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { cerrarSesion } from "@/app/acciones-sesion";
import { Button } from "@/components/ui/button";
import { guardarTodoAntesDeSalir } from "@/lib/guardado-pendiente";

// Cerrar sesión: primero se guarda lo pendiente (por ejemplo el conteo de
// stock) mientras la sesión sigue viva, y recién después se sale.
export function BotonSalir() {
  const [saliendo, setSaliendo] = useState(false);

  async function salir(forzar = false) {
    setSaliendo(true);
    if (!forzar) {
      const ok = await guardarTodoAntesDeSalir();
      if (!ok) {
        setSaliendo(false);
        toast.error(
          "No se pudo guardar el stock en el servidor (¿sin internet?). Quedó guardado en este celular. Probá de nuevo en un momento.",
          { action: { label: "Salir igual", onClick: () => void salir(true) }, duration: 15000 }
        );
        return;
      }
    }
    await cerrarSesion();
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={() => void salir()} disabled={saliendo}>
      {saliendo ? <Loader2 className="animate-spin" /> : <LogOut />}
      <span className="hidden sm:inline">Salir</span>
    </Button>
  );
}
