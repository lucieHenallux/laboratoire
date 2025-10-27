import {Router} from 'express';
import {default as productRouter} from "./product.js";
import {default as purchaseRouter} from "./purchase.js";
import {default as clientRouter} from "./client.js";
import {default as managerRouter} from "./manager.js";

const router = Router();

router.use("/product", productRouter);
router.use("/purchase", purchaseRouter);
router.use("/client", clientRouter);
router.use('/manager', managerRouter);

router.use((req, res)=>{
    console.error(`Bad URL: ${req.path}`);
    return res.status(404).send("Il ne s'agit pas d'une URL prise en charge par l'application");
})

export default router;