import { z } from "zod";

const timeFormat = /^([0-1]\d|2[0-3]):[0-5]\d$/;

export const reservaCreateSchema = z.object({
  body: z.object({
    espacioId: z.number().int().positive(),
    emailCliente: z.string().email(),
    fechaReserva: z.string().date(),
    horaInicio: z.string().regex(timeFormat, "Formato HH:mm inválido"),
    horaFin: z.string().regex(timeFormat, "Formato HH:mm inválido"),
  }),
});

export const reservaUpdateSchema = reservaCreateSchema.deepPartial();
