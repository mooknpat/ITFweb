let accountBalance = 0;
let cashBalance = 0;

const logArea = document.getElementById('log');
const accountInput = document.getElementById('accountBalance');
const cashInput = document.getElementById('cashBalance');
const amountInput = document.getElementById('amount');
const operationType = document.getElementById('operationType');

document.getElementById('proceedBtn').addEventListener('click', () => {
  const amount = Number(amountInput.value);
  if (operationType.value === 'deposit') {
    accountBalance += amount;
    cashBalance -= amount;
    addLog(`Deposited ${amount}`);
  } else {
    if (accountBalance >= amount) {
      accountBalance -= amount;
      cashBalance += amount;
      addLog(`Withdrew ${amount}`);
    } else {
      addLog(`❌ Withdraw failed (insufficient balance)`);
    }
  }
  updateDisplay();
});

document.getElementById('changeBtn').addEventListener('click', () => {
  accountBalance = Number(accountInput.value);
  cashBalance = Number(cashInput.value);
  addLog(`Balances changed manually.`);
  updateDisplay();
});

function addLog(text) {
  const now = new Date().toLocaleTimeString();
  logArea.value += `\n[${now}] ${text} | Account: ${accountBalance}, Cash: ${cashBalance}`;
  logArea.scrollTop = logArea.scrollHeight;
}

function updateDisplay() {
  accountInput.value = accountBalance;
  cashInput.value = cashBalance;
}