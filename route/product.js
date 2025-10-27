import {Router} from 'express';
/*import {
    addProduct,
    updateProduct,
    deleteProduct
} from "../controler/product.js";*/
import {getProduct, addProduct, updateProduct, deleteProduct} from "../controler/productORM.js";


const router = Router();

router.get('/:id', getProduct);
router.post('/', addProduct);
router.patch('/', updateProduct);
router.delete('/:id', deleteProduct);

export default router;