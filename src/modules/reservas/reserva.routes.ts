import { Router } from "express";
import { reservaController } from "./reserva.controller";
import { validate } from "../../middleware/validate.middleware";
import { requireApiKey } from "../../middleware/apiKey.middleware";
import { reservaCreateSchema, reservaUpdateSchema } from "./reserva.schema";

const router = Router();

router.use(requireApiKey);

router.post("/", validate(reservaCreateSchema), reservaController.create);
router.get("/", reservaController.findAll);
router.get("/:id", reservaController.findById);
router.put("/:id", validate(reservaUpdateSchema), reservaController.update);
router.delete("/:id", reservaController.delete);

export default router;
