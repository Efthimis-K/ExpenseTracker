// // expense tracker logic here

// let transactions = [];
// let balance = 0;

// // function to add a transcation
// function addTransaction() {
//     const description = document.getElementById("description").value;
//     const amount = parseFloat(document.getElementById("amount").value);
//     const type = document.getElementById("type").value;

//     if (description === "" || amount === "" || type === "") {
//         alert("Please fill all the fields");
//         return;
//     }

//     const transaction = {
//         description, amount, type
//     }

//     transactions.push(transaction);
//     updateUI();
//     updateChart();

// }


// // function to update the UI
// function updateUI() {
//     // update transaction list
//     const transactionList = document.getElementById("transactionList");
//     transactionList.innerHTML = "";

//     transactions.forEach((transaction, index) => {
//         const li = document.createElement("li");
//         li.innerHTML = `
//         ${transaction.description} - $${transaction.amount}
//         <button onclick="deleteTransaction(${index})">Delete</button>
//         `;

//         // check if transaction is expense or income and add/remove from  balance
//         if (transaction.type === "expense") {
//             li.style.color = "red";
//             balance -= transaction.amount;
//         } else {
//             li.style.color = "green";
//             balance += transaction.amount;
//         }

//         transactionList.appendChild(li);
//     });

//     // function to remove a transaction
//     function deleteTransaction(index) {
//         transactions.splice(index, 1);
//         updateUI();
//         updateChart();
//     }

//     // initialize Chart
//     const ctx = document.getElementById("expenseChart").getContext("2d");
//     let chart = new Chart(ctx, {
//         type: "doughnut",
//         data: {
//             labels: ["Expense", "Income"],
//             datasets: [{
//                 label: "Total Overview",
//                 data: [0, 0],
//                 backgroundColor: ["green", "red"]
//             }]
//         },
//     });


//     // function to update chart
//     function updateChart() {
//         let totalIncome = transactions
//             .filter(t => t.type === "income")
//             .reduce((sum, t) => sum + t.amount, 0);

//         let totalExpense = transactions
//             .filter(t => t.type === "expense")
//             .reduce((sum, t) => sum + t.amount, 0);

//         // chart data
//         chart.data.datasets[0].data = [totalIncome, totalExpense];
//         chart.update();



//     }

// }


let transactions = [];
let balance = 0;
let chart = null;

document.addEventListener("DOMContentLoaded", function () {
    initializeChart();
});

function addTransaction() {
    const description = document.getElementById("description").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (description === "" || isNaN(amount) || amount <= 0 || type === "") {
        alert("Please fill all fields with valid values");
        return;
    }

    const transaction = {
        description,
        amount,
        type
    };

    transactions.push(transaction);
    updateUI();
    updateChart();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
}

function updateUI() {
    balance = 0;

    const transactionList = document.getElementById("transactionList");
    transactionList.innerHTML = "";

    transactions.forEach((transaction, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
        ${transaction.description} - $${transaction.amount.toFixed(2)}
        <button onclick="deleteTransaction(${index})">Delete</button>
        `;

        if (transaction.type === "expense") {
            li.style.color = "red";
            balance -= transaction.amount;
        } else {
            li.style.color = "green";
            balance += transaction.amount;
        }

        transactionList.appendChild(li);
    });

    document.getElementById("balance").textContent = `${balance.toFixed(2)}`;
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
    updateChart();
}

function initializeChart() {
    const ctx = document.getElementById("expenseChart").getContext("2d");
    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                label: "Total Overview",
                data: [0, 0],
                backgroundColor: ["green", "red"]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return `${context.label}: $${context.raw.toFixed(2)}`;
                        }
                    }
                }
            }
        }
    });
}

function updateChart() {
    if (!chart) {
        initializeChart();
        return;
    }

    let totalIncome = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    let totalExpense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    chart.data.datasets[0].data = [totalIncome, totalExpense];
    chart.update();
}
