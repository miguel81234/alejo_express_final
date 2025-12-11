import { z } from "zod";

export const createStudentSchema = z.object({
  firstName: z.string().min(1, "El nombre es requerido"),
  lastName: z.string().min(1, "El apellido es requerido"),
  email: z.string().email("Email inválido").min(1, "El email es requerido"),
});

export const updateStudentSchema = createStudentSchema.partial();