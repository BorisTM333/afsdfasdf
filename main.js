const bank = {
    interestRates: 1000,
    securitySetings: false ? "Tak" : "Nie",
}
let bankData = {
    name: "67bank",
    contact: "+48 677 676 767",
    accountBalance: 0,
    sessionStatus: false ? "Tak" : "Nie",
    numberOfLoginAttempts: 0,
    transactionLimits: 5000,
}
console.log("bank:")
console.log(bank);
console.log("bankData:")
console.log(bankData);

let loginButton = document.getElementById("login");
loginButton.addEventListener('click', function() {
    alert("Zostałeś zalogowany");
    sessionStatus = true ? "Tak" : "Nie";
    console.log("Status sesji: "+sessionStatus);

});

let balanseButton = document.getElementById("balance");
balanseButton.addEventListener('click', function() {
    let accountBalance = prompt(Number("Podaj saldo"));
    console.log("Saldo: "+accountBalance);
});

let checkLimitsButton = document.getElementById("checkLimits");
checkLimitsButton.addEventListener('click', function() {
    console.log("Limit tranzakcji to: "+bankData.transactionLimits);
})

const button = document.getElementById('login');
let clickCount = 0;

button.addEventListener('click', function() {
    clickCount++;
    console.log("Próbowano zalogować: "+clickCount+" razy");

});
