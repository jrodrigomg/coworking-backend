import { Router } from "express";
import { EspacioController } from "./espacio.controller";
import { validate } from "../../middleware/validate.middleware";
import { createEspacioSchema } from "./espacio.schema";

const router = Router();

router.post("/", validate(createEspacioSchema), EspacioController.create);
router.get("/", EspacioController.list);
router.get("/:id", EspacioController.get);
router.put("/:id", EspacioController.update);
router.delete("/:id", EspacioController.delete);

export default router;
