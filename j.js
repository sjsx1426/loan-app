let currentUser = null;

// Register
function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({ name, email, password, loans: [] });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered successfully");
}

// Login
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid login");
        return;
    }

    currentUser = user;
    document.getElementById("auth").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");

    loadLoans();
}

// Logout
function logout() {
    currentUser = null;
    location.reload();
}

// Apply Loan
function applyLoan() {
    const amount = parseFloat(document.getElementById("amount").value);

    if (amount > 50000) {
        alert("Loan rejected (limit exceeded)");
        return;
    }

    currentUser.loans.push({
        amount,
        status: "Approved"
    });

    saveUser();
    loadLoans();
}

// Load loans
function loadLoans() {
    const list = document.getElementById("loanList");
    list.innerHTML = "";

    currentUser.loans.forEach(l => {
        let li = document.createElement("li");
        li.innerText = `₹${l.amount} - ${l.status}`;
        list.appendChild(li);
    });
}

// Save user
function saveUser() {
    let users = JSON.parse(localStorage.getItem("users"));

    users = users.map(u =>
        u.email === currentUser.email ? currentUser : u
    );

    localStorage.setItem("users", JSON.stringify(users));
}

// EMI Calculator
function calculateEMI() {
    const P = parseFloat(document.getElementById("amount").value);
    const rate = parseFloat(document.getElementById("rate").value);
    const time = parseFloat(document.getElementById("time").value);

    let r = rate / 12 / 100;

    let emi = (P * r * Math.pow(1 + r, time)) /
              (Math.pow(1 + r, time) - 1);

    document.getElementById("emiResult").innerText =
        "Monthly EMI: ₹" + emi.toFixed(2);
}