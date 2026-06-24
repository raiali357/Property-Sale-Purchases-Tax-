const valueSlabs = [
  { max: 50000000, label: "Up to Rs. 50 million" },
  { max: 100000000, label: "Above Rs. 50 million up to Rs. 100 million" },
  { max: Infinity, label: "Above Rs. 100 million" },
];

const sellerRates = {
  active: [0.045, 0.05, 0.055],
  late: [0.075, 0.085, 0.095],
  notAtl: [0.115, 0.115, 0.115],
  nonFiler: [0.10, 0.10, 0.10],
};

const buyerRates = {
  active: [0.015, 0.02, 0.025],
  late: [0.045, 0.055, 0.065],
  notAtl: [0.105, 0.145, 0.185],
};

const statusLabels = {
  active: "ATL filer",
  late: "Late filer",
  notAtl: "Not ATL",
  nonFiler: "Non-filer other than NRP",
};

const oldPropertyCapitalGainRates = {
  plot: [0.15, 0.125, 0.10, 0.075, 0.05, 0.025, 0],
  constructed: [0.15, 0.10, 0.075, 0.05, 0, 0, 0],
  flat: [0.15, 0.075, 0, 0, 0, 0, 0],
};

const form = document.querySelector("#propertyForm");
const resetButton = document.querySelector("#resetButton");
const sellerRateTable = document.querySelector("#sellerRateTable");
const buyerRateTable = document.querySelector("#buyerRateTable");

const inputs = {
  transactionType: document.querySelector("#transactionType"),
  propertyValue: document.querySelector("#propertyValue"),
  sellerStatus: document.querySelector("#sellerStatus"),
  buyerStatus: document.querySelector("#buyerStatus"),
  purchaseCost: document.querySelector("#purchaseCost"),
  propertyCategory: document.querySelector("#propertyCategory"),
  acquisitionPeriod: document.querySelector("#acquisitionPeriod"),
  holdingPeriod: document.querySelector("#holdingPeriod"),
};

const output = {
  sellerTax: document.querySelector("#sellerTax"),
  sellerRate: document.querySelector("#sellerRate"),
  buyerTax: document.querySelector("#buyerTax"),
  buyerRate: document.querySelector("#buyerRate"),
  totalAdvanceTax: document.querySelector("#totalAdvanceTax"),
  capitalGainTax: document.querySelector("#capitalGainTax"),
  capitalGainRate: document.querySelector("#capitalGainRate"),
};

function formatPkr(value) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value))).replace("PKR", "Rs.");
}

function formatRate(rate) {
  return `${(rate * 100).toFixed(rate * 100 % 1 === 0 ? 0 : 1)}%`;
}

function readAmount(input) {
  const amount = Number(input.value);
  return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

function slabIndex(value) {
  return valueSlabs.findIndex((slab) => value <= slab.max);
}

function getRate(rates, status, value) {
  const index = Math.max(0, slabIndex(value));
  return rates[status][index];
}

function calculateCapitalGainTax(value) {
  const cost = readAmount(inputs.purchaseCost);
  const gain = Math.max(0, value - cost);

  if (!cost || !gain) {
    return { tax: 0, rate: 0, note: "Enter purchase cost to estimate" };
  }

  if (inputs.acquisitionPeriod.value === "after2024") {
    return {
      tax: gain * 0.15,
      rate: 0.15,
      note: "15% of gain for ATL persons",
    };
  }

  const period = Number(inputs.holdingPeriod.value);
  const category = inputs.propertyCategory.value;
  const rate = oldPropertyCapitalGainRates[category][period];

  return {
    tax: gain * rate,
    rate,
    note: `${formatRate(rate)} of gain based on holding period`,
  };
}

function renderResults() {
  const value = readAmount(inputs.propertyValue);
  const type = inputs.transactionType.value;

  const sellerRate = type === "purchase" ? 0 : getRate(sellerRates, inputs.sellerStatus.value, value);
  const buyerRate = type === "sale" ? 0 : getRate(buyerRates, inputs.buyerStatus.value, value);
  const sellerTax = value * sellerRate;
  const buyerTax = value * buyerRate;
  const capitalGain = type === "purchase" ? { tax: 0, rate: 0, note: "Applies on disposal / sale only" } : calculateCapitalGainTax(value);

  output.sellerTax.textContent = formatPkr(sellerTax);
  output.sellerRate.textContent = `Rate: ${formatRate(sellerRate)} (${statusLabels[inputs.sellerStatus.value]})`;
  output.buyerTax.textContent = formatPkr(buyerTax);
  output.buyerRate.textContent = `Rate: ${formatRate(buyerRate)} (${statusLabels[inputs.buyerStatus.value]})`;
  output.totalAdvanceTax.textContent = formatPkr(sellerTax + buyerTax);
  output.capitalGainTax.textContent = formatPkr(capitalGain.tax);
  output.capitalGainRate.textContent = capitalGain.note;
}

function renderTables() {
  sellerRateTable.innerHTML = valueSlabs
    .map((slab, index) => `
      <tr>
        <td>${slab.label}</td>
        <td>${formatRate(sellerRates.active[index])}</td>
        <td>${formatRate(sellerRates.late[index])}</td>
        <td>${formatRate(sellerRates.notAtl[index])}</td>
        <td>${formatRate(sellerRates.nonFiler[index])}</td>
      </tr>
    `)
    .join("");

  buyerRateTable.innerHTML = valueSlabs
    .map((slab, index) => `
      <tr>
        <td>${slab.label}</td>
        <td>${formatRate(buyerRates.active[index])}</td>
        <td>${formatRate(buyerRates.late[index])}</td>
        <td>${formatRate(buyerRates.notAtl[index])}</td>
      </tr>
    `)
    .join("");
}

form.addEventListener("input", renderResults);
form.addEventListener("change", renderResults);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderResults();
});

resetButton.addEventListener("click", () => {
  form.reset();
  renderResults();
  inputs.propertyValue.focus();
});

renderTables();
renderResults();
