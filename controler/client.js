import {pool} from "../database/database.js";
import * as clientModel from "../model/client.js";
import {readPerson} from "../model/person.js";
import 'dotenv/config.js';
import jwt from 'jsonwebtoken';



export const updateClient = async (req, res) => {
    try {
        console.log("===============");
        console.log(req.body);
        await clientModel.updateClient(pool, req.session.id, req.body);

        res.sendStatus(204);
    } catch (e) {
        console.error(e);
        res.sendStatus(500);
    }
};


export const readClientByEmail = async (req, res) => {
    try {
        const client = await clientModel.readClientByEmail(pool, req.params)
        res.send(client);
    } catch (e) {
        console.error(e);
        res.sendStatus(500);
    }

}

export const login = async (req, res) => {
    try{
        console.log("rentre dans la fonction log");
        const person=await readPerson(pool, req.body);
        if(person.id) {
            const token = jwt.sign(person, process.env.JWT_SECRET, {
                expiresIn: '24h'
            });
            res.status(201).send(token);
            console.log("envoi du jwt");
        }else {
            res.sendStatus(404);
        }
        }catch(err){
            console.error(err);
            res.sendStatus(500);
        }
};






