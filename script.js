let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const list = document.getElementById("list");
const totalEl = document.getElementById("total");

render();

function addExpense() {
    const name = document.getElementById("name").value.trim();
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (!name || !amount || !category || !date) {
        alert("Please fill all fields");
        return;
    }

    expenses.push({
        id: Date.now(),
        name,
        amount: parseFloat(amount),
        category,
        date
    });

    saveAndRender();
    clearInputs();
}

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    render();
}

function render() {
    list.innerHTML = "";

    if (expenses.length === 0) {
        list.innerHTML = `<li class="empty">No expenses added yet</li>`;
        totalEl.textContent = "0.00";
        return;
    }

    let total = 0;

    expenses.forEach(exp => {
        total += exp.amount;

        const li = document.createElement("li");
        li.className = "expense";

        li.innerHTML = `
            <div class="expense-info">
                <strong>${exp.name}</strong>
                <small>${exp.date}</small>
                <span class="badge ${exp.category}">${exp.category}</span>
            </div>
            <div>
                ₹${exp.amount.toFixed(2)}
                <button class="delete" onclick="deleteExpense(${exp.id})">✕</button>
            </div>
        `;

        list.appendChild(li);
    });

    totalEl.textContent = total.toFixed(2);
}

function clearInputs() {
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
}
