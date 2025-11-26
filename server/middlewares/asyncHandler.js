/**
 * Async Handler Wrapper
 * Wraps async route handlers to automatically catch errors
 */

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;


