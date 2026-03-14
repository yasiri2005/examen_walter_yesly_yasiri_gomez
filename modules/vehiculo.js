import express from "express";
import { cnx } from "./bdatos.js";

export const vehiculo = express();

// listar todos
vehiculo.get("/vehiculo/listartodos",(req,res)=>{
    let sql = "SELECT * FROM vehiculo ORDER BY placa";

    cnx.query(sql,(err,results)=>{
        res.status(200).send({results});
    });
});

// buscar por placa
vehiculo.get("/vehiculo/listar/:placa",(req,res)=>{
    let placa = req.params.placa;

    let sql = "SELECT * FROM vehiculo WHERE placa=?";

    cnx.query(sql,[placa],(err,results)=>{
        res.status(200).send({results});
    });
});

// borrar
vehiculo.delete("/vehiculo/borrar/:placa",(req,res)=>{
    let placa = req.params.placa;

    let sql = "DELETE FROM vehiculo WHERE placa=?";

    cnx.query(sql,[placa],(err,results)=>{
        res.status(200).send({results});
    });
});

// crear
vehiculo.post("/vehiculo/crear",(req,res)=>{
    let datosFormularios = {
        placa:req.body.placa,
        descripcion:req.body.descripcion,
        cilindraje:req.body.cilindraje,
        marca:req.body.marca,
        modelo:req.body.modelo,
        fotografia:req.body.fotografia,
        observaciones:req.body.observaciones
    };

    let sql = "INSERT INTO vehiculo SET ?";

    cnx.query(sql,[datosFormularios],(err,results)=>{
        res.status(200).send({results});
    });
});

// editar
vehiculo.put("/vehiculo/editar/:placa",(req,res)=>{

    let placa = req.params.placa;

    let datosFormularios = {
        placa:req.body.placa,
        descripcion:req.body.descripcion,
        cilindraje:req.body.cilindraje,
        marca:req.body.marca,
        modelo:req.body.modelo,
        fotografia:req.body.fotografia,
        observaciones:req.body.observaciones
    };

    let sql = "UPDATE vehiculo SET ? WHERE placa=?";

    cnx.query(sql,[datosFormularios,placa],(err,results)=>{
        res.status(200).send({results});
    });
});