import {
  getProductBySlug,
  listProducts,
} from '../services/productService.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProducts = asyncHandler(async (req, res) => {
  const { items, meta } = await listProducts(req.validated.query);
  return sendSuccess(res, { data: items, meta });
});

export const getProduct = asyncHandler(async (req, res) => {
  const { slug } = req.validated.params;
  const product = await getProductBySlug(slug);
  return sendSuccess(res, { data: product });
});
