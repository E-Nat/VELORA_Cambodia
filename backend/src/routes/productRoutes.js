import { Router } from 'express';
import { getProduct, getProducts } from '../controllers/productController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  listProductsQuerySchema,
  productSlugParamSchema,
} from '../validators/catalogValidator.js';

const router = Router();

router.get(
  '/',
  validateRequest({ query: listProductsQuerySchema }),
  getProducts
);

router.get(
  '/:slug',
  validateRequest({ params: productSlugParamSchema }),
  getProduct
);

export default router;
