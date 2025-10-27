import {createPurchase} from "../model/purchase.js";
import {pool} from "../database/database.js";
import {createUser} from "../model/client.js";

export const postPurchase = async (req, res) => {
    try {
        await createPurchase(pool, req.val, req.body.client);
        res.sendStatus(201);
    } catch (e) {
        console.error(e);
        res.sendStatus(500);
    }
};

export const purchaseWithRegistration = async (req, res) => {
    let SQLClient;
    try {
        SQLClient = await pool.connect();
        await SQLClient.query("BEGIN");
        const {id: clientID} = await createUser(SQLClient, req.body.client);
        const {articleID, quantity} = req.body.purchase;
        await createPurchase(SQLClient, {articleID, quantity}, clientID);
        await SQLClient.query("COMMIT");
        res.sendStatus(201);

    } catch (err) {
        console.error(err);
        try {
            //1. vérifier si on a un client SQL. Si oui, il faut effectuer un ROLLBACK
            if (SQLClient) {
                await SQLClient.query("ROLLBACK");
            }
        }catch (err)
            {
                console.error(err);
            }
        finally
            {
                res.sendStatus(500);
            }
            if(SQLClient){
                SQLClient.release();
            }
        }




};