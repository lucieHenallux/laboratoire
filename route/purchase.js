import Router from 'express';
import {postPurchase, purchaseWithRegistration} from "../controler/purchase.js";

const router = new Router();

router.post("/", postPurchase);
router.post("/withRegistration", purchaseWithRegistration);

export default router;