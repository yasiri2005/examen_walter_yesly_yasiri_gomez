import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.APP_PORT || 3000;

app.listen(PORT, () => {

    console.log(`Servidor corriendo en: ${PORT}`);

    console.log(process.env); 
    console.log(process.env.OS);
    console.log(process.env.NUMBER_OF_PROCESSORS);
    console.log(process.env.NODE);
    console.log(process.env.COMPUTERNAME);
    console.log(process.env.HOST);
    console.log(process.env.DB_BASE);

});