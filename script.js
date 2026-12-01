
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");
const transactionList = document.getElementById("transaction-list");

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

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

    transactions.forEach(transaction => {
        const li = document.createElement("li");

        if (transaction.type === "expense") {
            li.classList.add("expense");
        }

        const details = document.createElement("span");
        details.textContent = transaction.description;

        const amount = document.createElement("strong");
        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent = sign + formatMoney(transaction.amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        li.append(details, amount, deleteButton);
        transactionList.appendChild(li);
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));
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
});

function deleteTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    updateDashboard();
}

updateDashboard();
