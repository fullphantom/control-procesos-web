import { z } from "zod";

export const processSchema = z.object({

    tema: z
        .string()
        .min(3, "El tema debe tener mínimo 3 caracteres"),

    fecha: z.string(),

    avance: z.string(),

    orfeo: z.string(),

    bandeja: z.string(),

    estado: z.string(),

    orden: z
        .number()
        .min(1),

    estado_flujo: z.string(),

});