// Expense array to store all expenses
let expenses = [];

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set today's date as default
    document.getElementById('date').valueAsDate = new Date();
    
    // Add form submission event listener
    document.getElementById('expenseForm').addEventListener('submit', handleFormSubmit);
    
    // Initial display update
    updateDisplay();
});

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    // Create expense object
    const expense = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        date: date
    };

    // Add expense to array
    expenses.push(expense);
    
    // Update display
    updateDisplay();
    
    // Reset form
    resetForm();
}

// Reset the form to default values
function resetForm() {
    document.getElementById('expenseForm').reset();
    document.getElementById('date').valueAsDate = new Date();
}

// Update all display elements
function updateDisplay() {
    updateSummary();
    displayExpenses();
}

// Update summary statistics
function updateSummary() {
    // Calculate total amount
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    // Calculate monthly total
    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthlyTotal = expenses
        .filter(expense => expense.date.startsWith(currentMonth))
        .reduce((sum, expense) => sum + expense.amount, 0);

    // Update DOM elements
    document.getElementById('totalAmount').textContent = `$${total.toFixed(2)}`;
    document.getElementById('monthlyAmount').textContent = `$${monthlyTotal.toFixed(2)}`;
    document.getElementById('totalItems').textContent = expenses.length;
}

// Display expenses list
function displayExpenses() {
    const expensesList = document.getElementById('expensesList');
    
    // Check if there are no expenses
    if (expenses.length === 0) {
        expensesList.innerHTML = '<div class="no-expenses">No expenses added yet.</div>';
        return;
    }

    // Sort expenses by date (newest first)
    const sortedExpenses = expenses.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Generate HTML for expenses
    const expensesHTML = sortedExpenses.map(expense => `
        <div class="expense-item">
            <div class="expense-details">
                <div>${expense.description}</div>
                <div class="expense-category">${expense.category}</div>
                <div class="expense-date">${formatDate(expense.date)}</div>
            </div>
            <div>
                <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
                <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
            </div>
        </div>
    `).join('');

    // Update expenses list
    expensesList.innerHTML = expensesHTML;
}

// Delete an expense
function deleteExpense(id) {
    // Remove expense from array
    expenses = expenses.filter(expense => expense.id !== id);
    
    // Update display
    updateDisplay();
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Optional: Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press Ctrl/Cmd + Enter to submit form
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const form = document.getElementById('expenseForm');
        if (form.checkValidity()) {
            form.dispatchEvent(new Event('submit'));
        }
    }
});