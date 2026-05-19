let total = 0;

function addExpense() {

    let name = document.getElementById("expenseName").value;

    let amount = document.getElementById("expenseAmount").value;

    if(name === "" || amount === "") {
        alert("Please enter all fields");
        return;
    }

    let expenseList = document.getElementById("expenseList");

    let li = document.createElement("li");

    li.innerHTML = `${name} - ₹${amount}`;

    expenseList.appendChild(li);

    total = total + parseInt(amount);

    document.getElementById("total").innerText = total;

    document.getElementById("expenseName").value = "";

    document.getElementById("expenseAmount").value = "";
}