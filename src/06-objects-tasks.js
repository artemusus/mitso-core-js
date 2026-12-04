/* ************************************************************************************************
 *                                                                                                *
 * Please read the following tutorial before implementing tasks:                                   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object        *
 *                                                                                                *
 ************************************************************************************************ */

/**
 * Returns the rectangle object with width and height parameters and getArea() method
 */
function Rectangle(width, height) {
  this.width = width;
  this.height = height;
  this.getArea = function getArea() {
    return this.width * this.height;
  };
}

/**
 * Returns the JSON representation of specified object
 */
function getJSON(obj) {
  return JSON.stringify(obj);
}

/**
 * Returns the object of specified type from JSON representation
 */
function fromJSON(proto, json) {
  const obj = JSON.parse(json);
  Object.setPrototypeOf(obj, proto);
  return obj;
}

/**
 * Css selectors builder
 */
class CssSelector {
  constructor() {
    this.selector = '';
    this.usedParts = {
      element: false,
      id: false,
      pseudoElement: false,
    };
    this.partOrder = {
      element: 1,
      id: 2,
      class: 3,
      attr: 4,
      pseudoClass: 5,
      pseudoElement: 6,
    };
    this.currentMaxOrder = 0;
  }

  addPart(type, prefix, value) {
    if (['element', 'id', 'pseudoElement'].includes(type)) {
      if (this.usedParts[type]) {
        throw new Error(
          'Element, id and pseudo-element should not occur more then one time inside the selector',
        );
      }
      this.usedParts[type] = true;
    }

    const currentOrder = this.partOrder[type];
    if (currentOrder < this.currentMaxOrder) {
      throw new Error(
        'Selector parts should be arranged in the following order: element, id, class, attribute, pseudo-class, pseudo-element',
      );
    }
    this.currentMaxOrder = currentOrder;

    this.selector += `${prefix}${value}`;
    return this;
  }

  element(value) {
    return this.addPart('element', '', value);
  }

  id(value) {
    return this.addPart('id', '#', value);
  }

  class(value) {
    return this.addPart('class', '.', value);
  }

  attr(value) {
    return this.addPart('attr', '[', `${value}]`);
  }

  pseudoClass(value) {
    return this.addPart('pseudoClass', ':', value);
  }

  pseudoElement(value) {
    return this.addPart('pseudoElement', '::', value);
  }

  stringify() {
    return this.selector;
  }
}

const cssSelectorBuilder = {
  element(value) {
    return new CssSelector().element(value);
  },

  id(value) {
    return new CssSelector().id(value);
  },

  class(value) {
    return new CssSelector().class(value);
  },

  attr(value) {
    return new CssSelector().attr(value);
  },

  pseudoClass(value) {
    return new CssSelector().pseudoClass(value);
  },

  pseudoElement(value) {
    return new CssSelector().pseudoElement(value);
  },

  combine(selector1, combinator, selector2) {
    const combined = new CssSelector();
    combined.selector = `${selector1.stringify()} ${combinator} ${selector2.stringify()}`;
    return combined;
  },
};

module.exports = {
  Rectangle,
  getJSON,
  fromJSON,
  cssSelectorBuilder,
};
