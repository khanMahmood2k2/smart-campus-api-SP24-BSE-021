// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  let status = err.status || err.statusCode || 500;
  if (err.name === 'CastError') status = 400;
  if (err.name === 'ValidationError') status = 400;

  if (status >= 500) {
    console.error(err);
  }

  if (status >= 500) {
    return res.status(500).json({ message: 'Internal server error' });
  }
  const message = err.name === 'CastError' ? 'Invalid id' : err.message;
  return res.status(status).json({ message });
}

module.exports = errorHandler;
