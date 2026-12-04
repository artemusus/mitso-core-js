/* ************************************************************************************************
 *                                                                                                *
 * Please read the following tutorial before implementing tasks:                                   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise       *
 *                                                                                                *
 ************************************************************************************************ */

/**
 * Return Promise object that is resolved with string value === 'Hooray!!! She said "Yes"!',
 * if boolean value === true is passed, resolved with string value === 'Oh no, she said "No".',
 * if boolean value === false is passed, and rejected
 * with error message === 'Wrong parameter is passed! Ask her again.',
 * if is not boolean value passed
 */
function willYouMarryMe(isPositiveAnswer) {
  return new Promise((resolve, reject) => {
    if (typeof isPositiveAnswer !== 'boolean') {
      reject(new Error('Wrong parameter is passed! Ask her again.'));
    } else if (isPositiveAnswer) {
      resolve('Hooray!!! She said "Yes"!');
    } else {
      resolve('Oh no, she said "No".');
    }
  });
}

/**
 * Return Promise object that should be resolved with array containing plain values.
 * Function receive an array of Promise objects.
 */
function processAllPromises(array) {
  return Promise.all(array);
}

/**
 * Return Promise object that should be resolved with value received from
 * Promise object that will be resolved first.
 * Function receive an array of Promise objects.
 */
function getFastestPromise(array) {
  return Promise.race(array);
}

/**
 * Return Promise object that should be resolved with value that is
 * a result of action with values of all the promises that exists in array.
 * If some of promise is rejected you should catch it and process the next one.
 */
function chainPromises(array, action) {
  // Оборачиваем все промисы в Promise.resolve, чтобы сразу повесить на них обработчик
  // и избежать UnhandledRejection, когда промисы отклоняются "в фоне"
  const safeArray = array.map((p) => Promise.resolve(p).catch(() => undefined));

  // Используем reduce для последовательного вызова промисов
  return safeArray
    .reduce(
      (acc, currentPromise) => acc.then(() => currentPromise).then((value) => {
        if (value === undefined) return acc; // Пропускаем, если промис упал
        return value;
      }),
      Promise.resolve(),
    )
    .then(async () => {
      let hasValue = false;
      let result;

      // Проходим по уже "безопасному" массиву и собираем результат
      for (let i = 0; i < safeArray.length; i += 1) {
        // eslint-disable-next-line no-await-in-loop
        const value = await safeArray[i];
        if (value !== undefined) {
          if (!hasValue) {
            hasValue = true;
            result = value;
          } else {
            result = action(result, value);
          }
        }
      }
      return result;
    });
}

module.exports = {
  willYouMarryMe,
  processAllPromises,
  getFastestPromise,
  chainPromises,
};
