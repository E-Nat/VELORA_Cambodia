import { listCategories } from '../services/categoryService.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getCategories = asyncHandler(async (_req, res) => {
  const categories = await listCategories();
  return sendSuccess(res, {
    data: categories,
    meta: { total: categories.length },
  });
});
