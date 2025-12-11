import { Router } from "express";
import {
    createStudent,
    deleteStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
} from "../controllers/students.controller";
import { validateSchema } from "../middlewares/validate-schema.middleware";
import { createStudentSchema, updateStudentSchema } from "../schemas/student.schema";

const router = Router();

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", validateSchema(createStudentSchema), createStudent);
router.put("/:id", validateSchema(updateStudentSchema), updateStudent);
router.delete("/:id", deleteStudent);

export default router;