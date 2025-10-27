import {pool} from "../database/database.js";
import {updateClient as updateC} from "../model/manager.js";

export const updateClient = async (req, res) => {
    try {
        await updateC(pool, req.body);
        res.sendStatus(204);
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
};