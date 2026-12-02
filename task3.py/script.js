
function checkEven() {
    let number = Number(document.getElementById("number").value);

    if (document.getElementById("number").value === "") {
        evenResult.textContent = "Введите число!";
        return;
    }

    evenResult.textContent = number % 2 === 0
        ? "Число четное"
        : "Число нечетное";
}

function calculate() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let op = document.getElementById("operation").value;
    let result;

    if (num1.value === "" || num2.value === "") {
        calcResult.textContent = "Введите оба числа!";
        return;
    }

    switch (op) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            if (b === 0) {
                calcResult.textContent = "Делить на ноль нельзя!";
                return;
            }
            result = a / b;
            break;
    }

    calcResult.textContent = "Результат: " + result;
}

let balance = 1000;

function deposit() {
    let amount = Number(document.getElementById("amount").value);

    if (!Number.isInteger(amount) || amount <= 0) {
        bankResult.textContent = "Введите положительную целую сумму!";
        return;
    }

    balance += amount;
    updateBalance("Счет пополнен!");
}

function withdraw() {
    let amount = Number(document.getElementById("amount").value);

    if (!Number.isInteger(amount) || amount <= 0) {
        bankResult.textContent = "Введите положительную целую сумму!";
        return;
    }

    if (amount > balance) {
        bankResult.textContent = "Недостаточно средств!";
        return;
    }

    balance -= amount;
    updateBalance("Деньги сняты!");
}

function updateBalance(message) {
    document.getElementById("balance").textContent = balance;
    document.getElementById("bankResult").textContent = message;
}
