
const form = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transaction-list");
const emptyMessage = document.getElementById("empty-message");

let transactions = [];

try {
    const savedData = JSON.parse(
        localStorage.getItem("expenseTrackerTransactions")
    );

    if (Array.isArray(savedData)) {
        transactions = savedData.filter(item =>
            item &&
            Number.isFinite(item.id) &&
            typeof item.description === "string" &&
            Number.isFinite(item.amount) &&
            item.amount > 0 &&
            ["income", "expense"].includes(item.type)
        );
    }
} catch (error) {
    transactions = [];
}

function formatMoney(amount) {
    return "₹" + amount.toFixed(2);
}

function updateDashboard() {

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const expense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = income - expense;

    balanceElement.textContent = formatMoney(balance);
    incomeElement.textContent = formatMoney(income);
    expenseElement.textContent = formatMoney(expense);

    transactionList.innerHTML = "";

    emptyMessage.style.display =
        transactions.length === 0 ? "block" : "none";

    transactions.forEach(transaction => {

        const li = document.createElement("li");

        if (transaction.type === "expense") {
            li.classList.add("expense");
        }

        const details = document.createElement("span");
        details.className = "transaction-details";
        details.textContent = transaction.description;

        const amount = document.createElement("strong");
        amount.className = "transaction-amount";

        const sign =
            transaction.type === "income" ? "+" : "-";

        amount.textContent =
            sign + formatMoney(transaction.amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        li.append(details, amount, deleteButton);

        transactionList.appendChild(li);
    });

    localStorage.setItem(
        "expenseTrackerTransactions",
        JSON.stringify(transactions)
    );
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    updateDashboard();

    form.reset();
    descriptionInput.focus();
});

function deleteTransaction(id) {

    transactions = transactions.filter(
        item => item.id !== id
    );

    updateDashboard();
}

updateDashboard();
