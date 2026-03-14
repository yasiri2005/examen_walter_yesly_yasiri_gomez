import { cnx } from "../../modules/bdatos.js";

export const VehiculoModel = {

async findALL(){

    return new Promise((resolve,reject)=>{

        cnx.query("SELECT * FROM vehiculo",(err,result)=>{
            if(err) reject(err);
            else resolve(result);
        });

    });

},

async findByPlaca(placa){

    return new Promise((resolve,reject)=>{

        cnx.query("SELECT * FROM vehiculo WHERE placa=?",[placa],(err,result)=>{
            if(err) reject(err);
            else resolve(result);
        });

    });

},

async create(data){

    return new Promise((resolve,reject)=>{

        cnx.query("INSERT INTO vehiculo SET ?",[data],(err,result)=>{
            if(err) reject(err);
            else resolve(result);
        });

    });

},

async delete(placa){

    return new Promise((resolve,reject)=>{

        cnx.query("DELETE FROM vehiculo WHERE placa=?",[placa],(err,result)=>{
            if(err) reject(err);
            else resolve(result);
        });

    });

},

async update(placa,data){

    return new Promise((resolve,reject)=>{

        cnx.query("UPDATE vehiculo SET ? WHERE placa=?",[data,placa],(err,result)=>{
            if(err) reject(err);
            else resolve(result);
        });

    });

}

};