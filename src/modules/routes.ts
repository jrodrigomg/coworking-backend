import { Router } from "express";
import espacioRoutes from "./espacios/espacio.routes";
import reservaRoutes from "./reservas/reserva.routes";

const router = Router();

router.use("/espacios", espacioRoutes);
router.use("/reservas", reservaRoutes);

export default router;
