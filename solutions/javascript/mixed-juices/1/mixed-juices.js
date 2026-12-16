// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  let number = 0;
  
  switch(name) {
    case 'Pure Strawberry Joy':
      number = 0.5;
      break;
  case 'Energizer':
      number = 1.5;
      break;
  case 'Green Garden':
      number = 1.5;
      break;
  case 'Tropical Island':
      number = 3;
      break;
  case 'All or Nothing':
      number = 5;
      break;
  default:
      number =  2.5;
  }
  
  return number;
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let limesToCut = 0;
  let wedges = 0

  for(let i = 0; i < limes.length && wedges < wedgesNeeded; i++) {
    if(wedges < wedgesNeeded) {
      switch(limes[i]) {
        case "small":
          wedges += 6;
          limesToCut++
          break;
        case "medium":
          wedges += 8;
          limesToCut++
          break;
        default:
          wedges += 10;
          limesToCut++
      }  
    }
  };

  return limesToCut;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  while(timeLeft > 0 && orders.length > 0) {
    timeLeft -= timeToMixJuice(orders.shift());
  }

  return orders;
}
