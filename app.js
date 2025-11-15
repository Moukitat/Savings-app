// Simple savings app for students
// Handles: registration, tier validation, weekly interest simulation, withdrawal

// ----- Tier data -----
const MAX_MEMBERS = 12;
const TIERS = {
  1: { amount: 10000, rate: 0.05, label: "Tier 1" },
  2: { amount: 20000, rate: 0.10, label: "Tier 2" },
  3: { amount: 30000, rate: 0.20, label: "Tier 3" },
};

// ----- App state -----
let members = []; // each member: { id, name, tier, capital }

// ----- DOM references -----
const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const tierSelect = document.getElementById("tier");
const amountInput = document.getElementById("amount");
const resetBtn = document.getElementById("resetBtn");

const memberCountEl = document.getElementById("memberCount");
const totalSavedEl = document.getElementById("totalSaved");
const totalValueEl = document.getElementById("totalValue");

const membersBody = document.getElementById("membersBody");
const simulateWeekBtn = document.getElementById("simulateWeek");
const simulateMultipleBtn = document.getElementById("simulateMultiple");

// ----- Helpers -----
function formatN(n) {
  return Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function calculateWeeklyInterest(capital, tier) {
  return capital * TIERS[tier].rate;
}

// Auto-fill amount when tier changes
tierSelect.addEventListener("change", () => {
  const t = tierSelect.value;
  amountInput.value = t ? TIERS[t].amount : "";
});

// Validate tier amount
function validateTierAmount(tier, amount) {
  return TIERS[tier] && Number(amount) === TIERS[tier].amount;
}

// ----- Add student -----
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (members.length >= MAX_MEMBERS) {
    alert("Maximum of 12 members reached.");
    return;
  }

  const name = nameInput.value.trim();
  const tier = tierSelect.value;
  const amount = Number(amountInput.value);

  if (!name) return alert("Please enter the student's name.");
  if (!tier) return alert("Please select a tier.");
  if (!validateTierAmount(tier, amount))
    return alert("Amount does not match the selected tier.");

  members.push({
    id: Date.now() + Math.floor(Math.random() * 1000),
    name,
    tier: Number(tier),
    capital: amount
  });

  registerForm.reset();
  amountInput.value = "";

  render();
});

// ----- Remove / Withdraw -----
function withdrawMember(id) {
  const index = members.findIndex(m => m.id === id);
  if (index === -1) return;

  const m = members[index];
  const interest = calculateWeeklyInterest(m.capital, m.tier);
  const payout = m.capital + interest;

  if (!confirm(`${m.name} will withdraw ${formatN(payout)} Naira. Continue?`))
    return;

  members.splice(index, 1);
  render();
}

// ----- Simulate week(s) -----
function simulateWeeks(n = 1) {
  if (members.length === 0) {
    return alert("No members to simulate.");
  }

  for (let i = 0; i < n; i++) {
    members = members.map(m => {
      const interest = calculateWeeklyInterest(m.capital, m.tier);
      return { ...m, capital: Number((m.capital + interest).toFixed(2)) };
    });
  }
  render();
}

// ----- Render UI -----
function render() {
  memberCountEl.textContent = members.length;

  const totalCapital = members.reduce((sum, m) => sum + m.capital, 0);
  totalSavedEl.textContent = formatN(totalCapital);
  totalValueEl.textContent = formatN(totalCapital);

  membersBody.innerHTML = "";

  members.forEach((m, i) => {
    const interest = calculateWeeklyInterest(m.capital, m.tier);
    const withdrawalValue = m.capital + interest;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${escapeHtml(m.name)}</td>
      <td>${TIERS[m.tier].label}</td>
      <td>${formatN(m.capital)}</td>
      <td>${formatN(interest)}</td>
      <td>${formatN(withdrawalValue)}</td>
      <td class="actions">
        <button class="btn" data-id="${m.id}">Withdraw</button>
      </td>
    `;
    membersBody.appendChild(tr);

    tr.querySelector("button").addEventListener("click", () => withdrawMember(m.id));
  });
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// Buttons
resetBtn.addEventListener("click", () => {
  if (confirm("Reset form?")) {
    registerForm.reset();
    amountInput.value = "";
  }
});

simulateWeekBtn.addEventListener("click", () => simulateWeeks(1));
simulateMultipleBtn.addEventListener("click", () => {
  if (confirm("Simulate 4 weeks?")) simulateWeeks(4);
});

render();

export function calculateInterest(amount, rate) {
    return amount * rate;
}