import Router from 'express';
import {updateClient} from "../controler/manager.js";
import {authbasic} from "../middleware/identification/basic.js";
import {manager} from "../middleware/authorization/mustBe.js";
import {managerValidatorMiddleware as MVM} from '../middleware/validation.js';

const router = Router();

router.patch("/client", authbasic, manager,MVM.updateClient, updateClient);

export default router;