/* *********************************************************************************************
 *                                                                                             *
 * Please read the following tutorial before implementing tasks:                                *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions                     *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments       *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures                            *
 *                                                                                             *
 ********************************************************************************************* */

/**
 * Returns the functions composition of two specified functions f(x) and g(x).
 */
function getComposition(f, g) {
  return function composition(x) {
    return f(g(x));
  };
}

/**
 * Returns the math power function with the specified exponent
 */
function getPowerFunction(exponent) {
  return function power(x) {
    return x ** exponent;
  };
}

/**
 * Returns the polynom function of one argument based on specified coefficients.
 */
function getPolynom(...coefficients) {
  if (coefficients.length === 0) return null;

  return function polynom(x) {
    return coefficients.reduce((acc, coef, index) => {
      const power = coefficients.length - 1 - index;
      return acc + coef * (x ** power);
    }, 0);
  };
}

/**
 * Memoizes passed function and returns function
 * which invoked first time calls the passed function and then always returns cached result.
 */
function memoize(func) {
  let cachedResult;
  let isCalculated = false;

  return function memoized() {
    if (!isCalculated) {
      cachedResult = func();
      isCalculated = true;
    }
    return cachedResult;
  };
}

/**
 * Returns the function trying to call the passed function and if it throws,
 * retrying it specified number of attempts.
 */
function retry(func, attempts) {
  return function retryer() {
    let lastError;
    for (let i = 0; i < attempts; i += 1) {
      try {
        return func();
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError;
  };
}

/**
 * Returns the logging wrapper for the specified method
 */
function logger(func, logFunc) {
  return function logged(...args) {
    const formattedArgs = args.map((arg) => JSON.stringify(arg)).join(',');
    logFunc(`${func.name}(${formattedArgs}) starts`);
    const result = func.apply(this, args);
    logFunc(`${func.name}(${formattedArgs}) ends`);
    return result;
  };
}

/**
 * Return the function with partial applied arguments
 */
function partialUsingArguments(fn, ...args1) {
  return function partial(...args2) {
    return fn.apply(this, [...args1, ...args2]);
  };
}

/**
 * Returns the id generator function that returns next integer starting
 * from specified number every time when invoking.
 */
function getIdGeneratorFunction(startFrom) {
  let currentId = startFrom;
  return function generator() {
    const id = currentId;
    currentId += 1;
    return id;
  };
}

module.exports = {
  getComposition,
  getPowerFunction,
  getPolynom,
  memoize,
  retry,
  logger,
  partialUsingArguments,
  getIdGeneratorFunction,
};
