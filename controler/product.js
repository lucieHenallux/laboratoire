import {pool} from "../database/database.js";
import * as productModel from "../model/productDB.js";
import res from "express/lib/response.js";
import req from "express/lib/request.js";


export const getProduct = async (req, res)=> {
    try {
        const produit = await productModel.readProduct(pool, req.params);
        if (produit) {
            res.send(produit);
        } else {
            res.sendStatus(404);
        }
    } catch (err) {
        res.sendStatus(500);
    }
};

export const addProduct = async (req, res) => {
    try {

        const id= await productModel.createProduct(pool, req.body);
        res.status(201).json({id});

    }catch (err){
        res.sendStatus(500);
    }};

export const updateProduct = async (req, res) => {
    try {
        await productModel.updateProduct(pool, req.body);
        res.sendStatus(204);

    }catch (err) {
        res.sendStatus(500);
    }};

export const deleteProduct = async (req, res) => {
    try {
           await productModel.deleteProduct(req.params);
           res.sendStatus(204);
    }catch (err) {
        res.sendStatus(500);
    }};


