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

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Random Generator//
function freelancerList() {
  const name = NAMES[getRandomInt(0, NAMES.length - 1)];
  const occupation = OCCUPATIONS[getRandomInt(0, OCCUPATIONS.length - 1)];
  const rate = getRandom.Int(PRICE_RANGE.min, PRICE_RANGE.max);
  return { name, occupation, rate };
}

// Array //
let freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);

// Average rate //
function calculateAverageRate(freelancers) {
  const total = freelancers.reduce((sum, f) => sum + f.rate, 0);
  return total / freelancers.length;
}

//var to store average rate of All Freelancers //
let averageRate = calculateAverageRate(freelancers);

// Component function  // TD and TR //
function FreelanceRow(freelnace) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
  <td>${freelancer.name}</td>
  <td>${freelancer.occupation}</td>
  <td>${freelancer.rate}</td>
`;
}

// Elements of Freelancers in state //
function FreelancerRows() {
  const tbody = document.createElement("tbody");
  tbody.id - "FreelancerRows";
  freelancers.forEach((f) => tbody.appendChild(FreelancerRow(f)));
  return tbody;
}

// Component Average rate of Freelancer //
function AverageRateComponent() {
  const p = document.createElement("p");
  p.textContent = `Average Rate: $${averageRate}/hr`;
  return p;
}

//
function render() {
  const app = document.getElementById("app");
  app.innerHTML = `
<h1>Freelancer Forum</h1>
${AverageRateComponent().outerHTML}
<table border="1" cellspacing="0" cellpadding="6">
<thead>
<tr>
<th>Name</th>
<th>Occupation</th>
<th>Rate</th>
</tr>
</thead>
<tbody id="FreelancerRows"></tbody>
 </table>
  `;
  app.querySelector("#FreelancerRows").replaceWith(FreelancerRows());
}
render();
