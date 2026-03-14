import express from "express";
import cors from "cors";
import vehiculoRutas from "./src/routes/vehiculo.route.js";

const app = express();

app.use(express.json());
app.use(cors());

//rutas
app.use("/api", vehiculoRutas);

export default app;