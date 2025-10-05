import express from "express";
import cors from "cors";
import "dotenv/config";
import clientesRouter from "./routes/clientes.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/clientes", clientesRouter);

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => console.log(`API corriendo en http://127.0.0.1:${PORT}`));
