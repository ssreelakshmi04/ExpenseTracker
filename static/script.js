const expenseForm = document.getElementById('expenseForm');
const expenseNameInput = document.getElementById('expenseName');
const expenseAmountInput = document.getElementById('expenseAmount');
const expenseCategoryInput = document.getElementById('expenseCategory');
const expenseList = document.getElementById('expenseList');
const totalExpensesDisplay = document.getElementById('totalExpenses');

function renderExpense(expense) {
    const listItem = document.createElement('li');
    listItem.innerHTML = `
        <strong>${expense.name}</strong> - <em>${expense.category}</em>
        <span>$${expense.amount.toFixed(2)}</span>
    `;
    expenseList.appendChild(listItem);
}

function updateTotalDisplay(total) {
    totalExpensesDisplay.textContent = total.toFixed(2);
}

function clearForm() {
    expenseNameInput.value = '';
    expenseAmountInput.value = '';
    expenseCategoryInput.value = '';
}

document.addEventListener('DOMContentLoaded', () => {
    expenseForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = expenseNameInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value);
        const category = expenseCategoryInput.value.trim();

        if (!name || isNaN(amount) || amount <= 0 || !category) {
            alert('Please fill in all fields with valid data.');
            return;
        }

        const newExpense = {
            name: name,
            amount: amount,
            category: category
        };

        try {
            const response = await fetch('/add_expense', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newExpense)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to add expense');
            }

            const data = await response.json();

            expenseList.innerHTML = '';
            if (data.current_expenses && Array.isArray(data.current_expenses)) {
                data.current_expenses.forEach(expense => renderExpense(expense));
            }
            updateTotalDisplay(data.total_expenses);
            clearForm();

        } catch (error) {
            console.error('Error submitting expense:', error);
            alert(`Error: ${error.message}`);
        }
    });
});