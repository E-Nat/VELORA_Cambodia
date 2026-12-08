import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { sendError } from '../utils/apiResponse.js';

export function errorHandler(err, _req, res, _next) {
  if (err instanceof ApiError) {
    return sendError(res, {
      statusCode: err.statusCode,
      code: err.code,
      message: err.message,
      details: err.details,
    });
  }

  if (err?.type === 'entity.parse.failed') {
    return sendError(res, {
      statusCode: 400,
      code: 'INVALID_JSON',
      message: 'Malformed JSON request body.',
    });
  }

  if (err?.message === 'Origin not allowed by CORS') {
    return sendError(res, {
      statusCode: 403,
      code: 'CORS_FORBIDDEN',
      message: 'Origin is not permitted by CORS policy.',
    });
  }

  const statusCode = Number(err?.statusCode) || 500;
  const message =
    env.nodeEnv === 'production'
      ? 'An unexpected error occurred.'
      : err?.message || 'Internal server error';

  if (env.nodeEnv !== 'test') {
    console.error('[UnhandledError]', err);
  }

  return sendError(res, {
    statusCode,
    code: 'INTERNAL_ERROR',
    message,
  });
}
