//! controlador para vehiculos

import { VehiculoModel } from "../models/vehiculo.model.js";

// listar todos
export const getVehiculos = async (req,res)=>{

try {

    const result = await VehiculoModel.findALL();
    res.json({result});

} catch (error) {

    res.status(500).json({error:"error al listar los vehiculos"});

}

};

// buscar por placa
export const getVehiculoByPlaca = async (req,res)=>{

try {

    const result = await VehiculoModel.findByPlaca(req.params.placa);
    res.json({result});

} catch (error) {

    res.status(500).json({error:"error al buscar el vehiculo"});

}

};

// crear vehiculo
export const createVehiculo = async (req,res)=>{

const data = {

    placa:req.body.placa,
    descripcion:req.body.descripcion,
    cilindraje:req.body.cilindraje,
    marca:req.body.marca,
    modelo:req.body.modelo,
    fotografia:req.body.fotografia,
    observaciones:req.body.observaciones

};

try {

    const result = await VehiculoModel.create(data);
    res.json({result});

} catch (error) {

    res.status(500).json({error:"error al registrar vehiculo"});

}

};

// borrar
export const deleteVehiculo = async (req,res)=>{

try {

    const result = await VehiculoModel.delete(req.params.placa);
    res.json({result});

} catch (error) {

    res.status(500).json({error:"error al eliminar vehiculo"});

}

};

// actualizar
export const updateVehiculo = async (req,res)=>{

const data = {

    descripcion:req.body.descripcion,
    cilindraje:req.body.cilindraje,
    marca:req.body.marca,
    modelo:req.body.modelo,
    fotografia:req.body.fotografia,
    observaciones:req.body.observaciones

};

try {

    const result = await VehiculoModel.update(req.params.placa,data);
    res.json({result});

} catch (error) {

    res.status(500).json({error:"error al actualizar vehiculo"});

}

};