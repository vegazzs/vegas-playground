let transaction = [
  {
    id: 1,
    title: "Bonus",
    amount: 2000,
    type: "income",
    category: "Income",
    date: "10 Dec",
  },
  {
    id: 2,
    title: "Bill",
    amount: 1000,
    type: "expense",
    category: "Bills & Utilities",
    date: "10 Dec",
  },
];

let selectedType = "income";
let activeFilter = "all";
let searchQuery = "";

let totalBalance = document.getElementById("total-balance");
let totalIncome = document.getElementById("total-income");
let totalExpense = document.getElementById("total-expense");
let form = document.getElementById("transaction-form");
let description = document.getElementById("description");
let amountInput = document.getElementById("amount");
let category = document.getElementById("category");
let transList = document.getElementById("transaction-list");
let search = document.getElementById("search");
let emptyState = document.getElementById("empty-state");
let transCount = document.getElementById("trans-count");
let headerDate = document.getElementById('header-date')

let transType = document.querySelector(".type-toggle");
let filterPills = document.querySelector(".filter-pills");


//For date.

headerDate.innerHTML = new Date().toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric'
})

//ONE STORED FORMATTER FOR NAIRA
const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

function formatNaira(amount) {
  return nairaFormatter.format(amount);
}

///THIS FUNCTION IS MEANT TO UPDATE THE SUMMARY CARD WITH THE ACCURATE CALCULATION
function updateSummary() {
  const totals = transaction.reduce(
    (acc, item) => {
      if (item.type === "income") {
        acc.income += item.amount;
      } else {
        acc.expense += item.amount;
      }
      return acc;
    },
    { income: 0, expense: 0 },
  );

  const balance = totals.income - totals.expense;

  totalBalance.textContent = formatNaira(balance);
  totalIncome.textContent = formatNaira(totals.income);
  totalExpense.textContent = formatNaira(totals.expense);
}

function renderTransaction() {
  const filtered = transaction.filter((item) => {
    const matchesPills =
      activeFilter === "all" ||
      item.type.toLowerCase() === activeFilter.toLowerCase() ||
      item.category.toLowerCase() === activeFilter.toLowerCase();

    const query = searchQuery.trim().toLowerCase();
    const matchesSearchQuery =
      item.title.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query);

      return matchesPills && matchesSearchQuery;
  });

  transCount.textContent = `(${filtered.length})`;
  emptyState.hidden = filtered.length > 0;
  transList.hidden = filtered.length === 0;

  transList.innerHTML = filtered.map((item) => {
    const isIncome = item.type === 'income';
    const sign = isIncome ? '+' : '-';
    const colorClass = isIncome ? 'green' : 'red'

    return `
    <li class="transaction-item" data-id="${item.id}">
        <div class="item-info">
          <p class="item-title">${item.title}</p>
          <span class="grey">${item.category} &bull; ${item.date}</span>
        </div>
        <div class="item-actions">
          <span class="item-amount ${colorClass}">${sign}${formatNaira(item.amount)}</span>
          <button type="button" class="delete-btn" aria-label="Delete ${item.title}">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </li>
    `;
  }).join('');
}

//EVENT LISTENERS
transType.addEventListener('click', (e) => {

  const btn = e.target.closest('.toggle-btn');
  if(!btn) return;

  selectedType = btn.dataset.type;
  category.disabled = selectedType === 'income'

  transType.querySelectorAll('.toggle-btn').forEach((b) => {
    b.classList.toggle('active', b === btn);
  })
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = description.value.trim();
  const amount = parseFloat(amountInput.value);

  if (!title || isNaN(amount) || amount <= 0) return;

  const formateDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  })

  const newTransaction = {
    id: Date.now(),
    title,
    amount,
    type: selectedType,
    category: selectedType === 'income' ? 'Income' : category.value,
    date: formateDate,
  }

  transaction.unshift(newTransaction);
  form.reset();
  renderApp();
})

transList.addEventListener('click', (e) => {
  const btn = e.target.closest('.delete-btn');

  if(!btn || !transList.contains(btn)) return;

  const li = btn.closest('.transaction-item');
  const idToDelete = Number(li.dataset.id);

  transaction = transaction.filter(item => item.id != idToDelete);
  renderApp();
});

filterPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');

  if (!btn || !filterPills.contains(btn)) return;

  activeFilter = btn.dataset.category

  filterPills.querySelectorAll('.pill').forEach((b) => {
    b.classList.toggle('active', b === btn);
  })

  renderTransaction();
})

search.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderTransaction();
})


function renderApp() {

  updateSummary();
  renderTransaction();
}

category.disabled = selectedType === 'income';
renderApp()
