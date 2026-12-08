import { ApiError } from '../utils/ApiError.js';

export function validateRequest({ params, query, body } = {}) {
  return (req, _res, next) => {
    const validated = {};

    if (params) {
      const result = params.safeParse(req.params);
      if (!result.success) {
        return next(
          new ApiError(
            400,
            'Invalid route parameters.',
            'VALIDATION_ERROR',
            result.error.flatten().fieldErrors
          )
        );
      }
      validated.params = result.data;
    }

    if (query) {
      const result = query.safeParse(req.query);
      if (!result.success) {
        return next(
          new ApiError(
            400,
            'Invalid query parameters.',
            'VALIDATION_ERROR',
            result.error.flatten().fieldErrors
          )
        );
      }
      validated.query = result.data;
    }

    if (body) {
      const result = body.safeParse(req.body);
      if (!result.success) {
        return next(
          new ApiError(
            400,
            'Invalid request body.',
            'VALIDATION_ERROR',
            result.error.flatten().fieldErrors
          )
        );
      }
      validated.body = result.data;
    }

    req.validated = validated;
    return next();
  };
}
