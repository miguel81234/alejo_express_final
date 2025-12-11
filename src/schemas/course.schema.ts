import { z } from "zod";

export const createCourseSchema = z.object({
  code: z.string().min(1, "El código es requerido"),
  name: z.string().min(1, "El nombre es requerido"),
  capacity: z.number().int("La capacidad debe ser un número entero").min(1, "La capacidad debe ser mayor a 0"),
});

export const updateCourseSchema = createCourseSchema.partial();