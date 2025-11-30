import { z } from "zod";

export const createEspacioSchema = z.object({
  body: z.object({
    nombre: z.string().min(1),
    ubicacion: z.string().min(1),
    capacidad: z.number().min(1),
    descripcion: z.string().optional(),
  }),
});
