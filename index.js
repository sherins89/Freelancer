/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;
// === Constants ===

function freelancerList() {
  const name = NAMES[getRandomInt(0, NAMES.lnegth - 1)];
  const occupation = OCCUPATIONS[getRandomInt(0, OCCUPATIONS.length - 1)];
  const rate = getRandom.Int(PRICE_RANGE.min, PRICE_RANGE.max);
  return { name, occupation, rate };
}
