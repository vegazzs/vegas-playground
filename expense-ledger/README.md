# Expense Ledger — A Beginner-Friendly Practice Project

A personal income and expense tracker built as part of **The Vegas Playground Projects** — a series of small, beginner-friendly builds for developers sharpening their core fundamentals. Log income and expenses in Nigerian Naira (`₦`), filter by category or type, search transactions in real time, and watch your balance recalculate automatically.

![Expense Ledger Preview](./assets/preview.png)

## Who This Is For

- Beginners learning how to manage application state in vanilla JavaScript without frameworks
- Developers practicing array methods (`.reduce()`, `.filter()`, `.map()`) on real UI data
- Anyone wanting to learn **Event Delegation** and clean DOM rendering patterns before moving to React

## Features

- **Live Balance Summary Card** — automatically calculates Total Balance, Total Income, and Total Expenses formatted in Nigerian Naira (`₦`)
- **Smart Transaction Form** — segmented Income/Expense toggle that disables the expense category dropdown when logging income
- **Combined Filtering & Search** — filter transactions by category or type pills while simultaneously searching by keyword
- **Event Delegation** — single parent listeners handle pill selection, type toggling, and row deletion efficiently
- **Dynamic Empty State** — automatically toggles between the transaction list and a clean empty-state view when no items match

## Tech Stack

- **HTML** — semantic structure and accessible form controls
- **CSS** — responsive two-column layout, custom variables, and card styling
- **JavaScript** — state-driven rendering, array transformations, `Intl.NumberFormat`, and `toLocaleDateString`

No frameworks, no build tools, no dependencies — intentionally kept lightweight so you can trace every line from user input to DOM update.

## Getting Started

Clone the repository:
   ```bash
   git clone https://github.com/vegazzs/vegas-playground.git/tree/main/expense-ledger
   ```

## Project Structure
```
expense-ledger/
├── assets/
│   └── preview.png
├── expense.html
├── expense.css
├── expense.js
└── README.md
```

## How It Works

The app follows a State → Render → Event Listener architecture so the UI always reflects a single source of truth:

- Central State: A transaction array holds all ledger objects (id, title, amount, type, category, date), alongside activeFilter, searchQuery, and selectedType.
- Balance Calculation (.reduce()): Whenever state changes, renderBalance() loops over transaction to sum income and expenses, subtracting them for the net balance and formatting values with Intl.NumberFormat('en-NG').
- Combined Filtering (.filter() + .map()): renderTransactions() passes the array through both the active category/type pill and the live search query before mapping matching items into HTML rows.
- Event Delegation: Instead of attaching individual listeners to every delete button or filter pill, single listeners on the parent containers use e.target.closest(...) and data-* attributes to update state and trigger a re-render.

## Ideas to Practice With This Project

- [ ] Persist transactions across page reloads using localStorage
- [ ] Add an edit button to update an existing transaction's title or amount
- [ ] Add a "Clear All" or "Reset Demo Data" button
- [ ] Export filtered transactions as a downloadable .csv file
- [ ] Add a monthly spending breakdown or budget limit warning


## Author

Built by [**Vegas**](https://vegazs.xyz) — part of [The Vegas Playground Projects](https://github.com/vegazzs/vegas-playground), a series of simple, beginner-friendly builds for developers just starting out.

## License

This project is open source and available under the [MIT License](LICENSE).