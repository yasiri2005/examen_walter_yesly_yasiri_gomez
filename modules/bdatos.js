//conexion a la base de datos
import mysql from "mysql2";
let cnx;
try {
   cnx = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "examen_w",
  // port:"3306",
});
} catch (error) {
    console.log(`Ha ocurrido un error en la conexion: ${error.message}`);
}
export { cnx };