import { z } from "zod";

export const createEnrollementSchema = z.object({
  studentId: z.number().int("El studentId debe ser un número entero"),
  courseId: z.number().int("El courseId debe ser un número entero"),
});

export const updateEnrollementSchema = createEnrollementSchema.partial();