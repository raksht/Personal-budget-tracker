const budgetForm = document.getElementById('budgetForm'); 
const incomeField = document.getElementById('income'); 
const expenseNameField = document.getElementById('expenseName'); 
const expenseAmountField = document.getElementById('expenseAmount'); 
const totalIncomeEl = document.getElementById('totalIncome'); 
const totalExpensesEl = document.getElementById('totalExpenses'); 
const balanceEl = document.getElementById('balance'); 
const expenseList = document.getElementById('expenseList'); 
let totalIncome = 0; 
let totalExpenses = 0; 
budgetForm.addEventListener('submit', function (event) { 
event.preventDefault(); // Prevent form submission 
// Get values from form 
const income = parseFloat(incomeField.value) || 0; 
const expenseName = expenseNameField.value; 
const expenseAmount = parseFloat(expenseAmountField.value) || 0;// Update total income if entered 
if (income > 0) { 
totalIncome = income; 
totalIncomeEl.textContent = totalIncome.toFixed(2); 
} 
// Add expense if valid 
if (expenseName && expenseAmount > 0) { 
totalExpenses += expenseAmount; 
totalExpensesEl.textContent = totalExpenses.toFixed(2); 
// Update balance 
const balance = totalIncome - totalExpenses; 
balanceEl.textContent = balance.toFixed(2); 
// Add expense to list 
const listItem = document.createElement('li'); 
listItem.innerHTML = ` 
<span>${expenseName}</span> 
<span>-₹${expenseAmount.toFixed(2)}</span> 
`; 
expenseList.appendChild(listItem); 
} 
// Clear the form 
expenseNameField.value = ''; 
expenseAmountField.value = ''; 
}); 
