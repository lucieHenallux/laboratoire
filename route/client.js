import Router from 'express';
import {readClientByEmail, updateClient, login} from "../controler/client.js";
import {authbasic} from "../middleware/identification/basic.js";
import {getProduct} from "../controler/productORM.js";
import {clientValidatorMiddleware as CVM} from "../middleware/validation.js";

const router = Router();
router.get('/:email', readClientByEmail);
router.post('/login', CVM.login, login);

router.patch("/me", authbasic,CVM.update, updateClient);

export default router;