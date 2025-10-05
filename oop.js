class Expense {
    constructor(title, amount, category){
        this.title = title;
        this.amount = amount;
        this.category = category;
    }
}


class ExpenseTracker {
    constructor(){
        this.expenses = [];
    }

    addExpense(expense){
        this.expenses.push(expense);
        this.displayExpenses();
        this.updateSummary();
    }

    deleteExpense(index){
        this.expenses.splice(index,1);
        this.displayExpenses();
        this.updateSummary();
    }

    displayExpenses(){
    const list = document.getElementById("expenseList");
    list.innerHTML = "";

    this.expenses.forEach((exp, index) => {
        const li = document.createElement("li");

        
        li.innerHTML = `
             <span>${exp.title} - <i class="fa-solid fa-indian-rupee-sign"></i>${exp.amount} [${exp.category}]</span>
            <span>
            <span>
                <button class="delete-btn"><i class="fa-solid fa-trash"></i> Delete</button>
            </span>
        `;

        li.querySelector('.delete-btn').addEventListener("click", () => {
            this.deleteExpense(index);
        });

        list.appendChild(li);
    });
}


    updateSummary(){
        const total = this.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        document.getElementById("totalAmount").textContent = total;
    }
}


const tracker = new ExpenseTracker();


const titleInput     = document.getElementById("title");
const amountInput    = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const addBtn         = document.getElementById("addExpenseBtn");


addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const amount = parseFloat(amountInput.value.trim());
    const category = categorySelect.value;

    if(!title || isNaN(amount) || amount <= 0){
        alert('Please enter valid title and amount');
        return;
    }

    const expense = new Expense(title, amount, category);
    tracker.addExpense(expense);

    
    titleInput.value = "";
    amountInput.value = "";
    categorySelect.value = 'food';
});

