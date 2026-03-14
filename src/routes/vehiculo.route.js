import { Router } from "express";

import * as VehiculoController from "../controllers/vehiculo.controller.js";

const router = Router();

router.get("/vehiculo/listartodos",VehiculoController.getVehiculos);
router.get("/vehiculo/listar/:placa",VehiculoController.getVehiculoByPlaca);
router.post("/vehiculo/crear",VehiculoController.createVehiculo);
router.delete("/vehiculo/borrar/:placa",VehiculoController.deleteVehiculo);
router.put("/vehiculo/editar/:placa",VehiculoController.updateVehiculo);

export default router;