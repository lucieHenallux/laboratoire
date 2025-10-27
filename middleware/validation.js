import * as clientValidator from './validator/client.js';
import * as managerValidator from './validator/manager.js';

export const clientValidatorMiddleware = {
    login: async(req, res, next) => {
        try {
            console.log("triste");
            req.val = await clientValidator.login.validate(req.body);
            next();
        }catch(e){
            res.status(400).send(e.messages);
        }
    },
    client : async (req, res, next) => {
        try {
            req.val = await clientValidator.client.validate(req.body);
            next();
        } catch (e){
            res.status(400).send(e.messages);
        }
    },
    update: async (req, res, next) => {
        try {
            req.val = await clientValidator.update.validate(req.body);
            next();
        } catch (e){
            res.status(400).send(e.messages);
        }
    }


};

export const managerValidatorMiddleware = {
    updateClient: async (req, res, next) => {
        try {
            req.val = await managerValidator.client.validate(req.body);
            next();
        } catch (e) {
            res.status(400).send(e.messages);
        }
    }
};