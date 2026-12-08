export function sendSuccess(res, { statusCode = 200, data = null, meta = undefined } = {}) {
  const payload = {
    success: true,
    data,
  };

  if (meta !== undefined) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
}

export function sendError(
  res,
  { statusCode = 500, code = 'INTERNAL_ERROR', message = 'Internal server error', details = null } = {}
) {
  const error = {
    code,
    message,
  };

  if (details !== null && details !== undefined) {
    error.details = details;
  }

  return res.status(statusCode).json({
    success: false,
    error,
  });
}
