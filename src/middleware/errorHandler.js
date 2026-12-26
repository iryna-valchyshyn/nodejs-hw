import createHttpError from 'http-errors';

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const isHttpError = err instanceof createHttpError.HttpError;
  const status = isHttpError ? err.statusCode : 500;

  res.status(status).json({
    message: err.message || 'Internal Server Error',
  });
};
