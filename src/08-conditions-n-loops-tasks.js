/* *************************************************************************************************
 *                                                                                                *
 * Please read the following tutorial before implementing tasks:                                   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling  *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration              *
 *                                                                                                *
 ************************************************************************************************ */

/**
 * Returns the 'Fizz','Buzz' or an original number using the following rules:
 */
function getFizzBuzz(num) {
  if (num % 3 === 0 && num % 5 === 0) return 'FizzBuzz';
  if (num % 3 === 0) return 'Fizz';
  if (num % 5 === 0) return 'Buzz';
  return num;
}

/**
 * Returns the factorial of the specified integer n.
 */
function getFactorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
}

/**
 * Returns the sum of integer numbers between n1 and n2 (inclusive).
 */
function getSumBetweenNumbers(n1, n2) {
  let sum = 0;
  for (let i = n1; i <= n2; i += 1) {
    sum += i;
  }
  return sum;
}

/**
 * Returns true, if a triangle can be built with the specified sides a, b, c
 */
function isTriangle(a, b, c) {
  return a + b > c && a + c > b && b + c > a;
}

/**
 * Returns true, if two specified axis-aligned rectangles overlap, otherwise false.
 */
function doRectanglesOverlap(rect1, rect2) {
  const overlapX = rect1.left < rect2.left + rect2.width
    && rect2.left < rect1.left + rect1.width;
  const overlapY = rect1.top < rect2.top + rect2.height
    && rect2.top < rect1.top + rect1.height;
  return overlapX && overlapY;
}

/**
 * Returns true, if point lies inside the circle, otherwise false.
 */
function isInsideCircle(circle, point) {
  const dx = point.x - circle.center.x;
  const dy = point.y - circle.center.y;
  const distanceSquared = dx * dx + dy * dy;
  return distanceSquared < circle.radius * circle.radius;
}

/**
 * Returns the first non repeated char in the specified strings otherwise returns null.
 */
function findFirstSingleChar(str) {
  const charCounts = {};
  for (let i = 0; i < str.length; i += 1) {
    const char = str[i];
    charCounts[char] = (charCounts[char] || 0) + 1;
  }
  for (let i = 0; i < str.length; i += 1) {
    if (charCounts[str[i]] === 1) {
      return str[i];
    }
  }
  return null;
}

/**
 * Returns the string representation of math interval.
 */
function getIntervalString(a, b, isStartIncluded, isEndIncluded) {
  const start = Math.min(a, b);
  const end = Math.max(a, b);
  const startBracket = isStartIncluded ? '[' : '(';
  const endBracket = isEndIncluded ? ']' : ')';
  return `${startBracket}${start}, ${end}${endBracket}`;
}

/**
 * Reverse the specified string (put all chars in reverse order)
 */
function reverseString(str) {
  return str.split('').reverse().join('');
}

/**
 * Reverse the specified integer number (put all digits in reverse order)
 */
function reverseInteger(num) {
  return parseInt(String(num).split('').reverse().join(''), 10);
}

/**
 * Validates the CCN (credit card number) and return true if CCN is valid
 */
function isCreditCardNumber(ccn) {
  const digits = String(ccn).split('').map(Number);
  let sum = 0;
  let isSecond = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = digits[i];
    if (isSecond) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isSecond = !isSecond;
  }

  return sum % 10 === 0;
}

/**
 * Returns the digital root of integer
 */
function getDigitalRoot(num) {
  let current = num;
  while (current > 9) {
    let sum = 0;
    const str = String(current);
    for (let i = 0; i < str.length; i += 1) {
      sum += Number(str[i]);
    }
    current = sum;
  }
  return current;
}

/**
 * Returns true if the specified string has the balanced brackets and false otherwise.
 */
function isBracketsBalanced(str) {
  const stack = [];
  const brackets = {
    ')': '(',
    ']': '[',
    '}': '{',
    '>': '<',
  };

  for (let i = 0; i < str.length; i += 1) {
    const char = str[i];
    if (['(', '[', '{', '<'].includes(char)) {
      stack.push(char);
    } else if ([')', ']', '}', '>'].includes(char)) {
      if (stack.pop() !== brackets[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

/**
 * Returns the string with n-ary (binary, ternary, etc, where n <= 10)
 * representation of specified number.
 */
function toNaryString(num, n) {
  return num.toString(n);
}

/**
 * Returns the common directory path for specified array of full filenames.
 */
function getCommonDirectoryPath(pathes) {
  if (pathes.length === 0) return '';

  const splitPathes = pathes.map((path) => path.split('/'));
  const minLength = Math.min(...splitPathes.map((p) => p.length));
  const commonParts = [];

  for (let i = 0; i < minLength; i += 1) {
    const part = splitPathes[0][i];
    const allMatch = splitPathes.every((p) => p[i] === part);
    if (allMatch) {
      commonParts.push(part);
    } else {
      break;
    }
  }

  if (commonParts.length === 0) return '';

  const result = commonParts.join('/');
  if (result === '') return '/';
  return `${result}/`;
}

/**
 * Returns the product of two specified matrixes.
 */
function getMatrixProduct(m1, m2) {
  const result = [];

  for (let i = 0; i < m1.length; i += 1) {
    result[i] = [];
    for (let j = 0; j < m2[0].length; j += 1) {
      let sum = 0;
      for (let k = 0; k < m1[0].length; k += 1) {
        sum += m1[i][k] * m2[k][j];
      }
      result[i][j] = sum;
    }
  }

  return result;
}

/**
 * Returns the evaluation of the specified tic-tac-toe position.
 */
function evaluateTicTacToePosition(position) {
  const lines = [
    [position[0][0], position[0][1], position[0][2]],
    [position[1][0], position[1][1], position[1][2]],
    [position[2][0], position[2][1], position[2][2]],
    [position[0][0], position[1][0], position[2][0]],
    [position[0][1], position[1][1], position[2][1]],
    [position[0][2], position[1][2], position[2][2]],
    [position[0][0], position[1][1], position[2][2]],
    [position[0][2], position[1][1], position[2][0]],
  ];

  for (let i = 0; i < lines.length; i += 1) {
    const [a, b, c] = lines[i];
    if (a && a === b && a === c) {
      return a;
    }
  }

  return undefined;
}

module.exports = {
  getFizzBuzz,
  getFactorial,
  getSumBetweenNumbers,
  isTriangle,
  doRectanglesOverlap,
  isInsideCircle,
  findFirstSingleChar,
  getIntervalString,
  reverseString,
  reverseInteger,
  isCreditCardNumber,
  getDigitalRoot,
  isBracketsBalanced,
  toNaryString,
  getCommonDirectoryPath,
  getMatrixProduct,
  evaluateTicTacToePosition,
};
