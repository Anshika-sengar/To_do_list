// Array to store all todo items (each item is an object)
let todoList = [
    {
        item: 'buymilk',      // task name
        dueDate: '4/10/2023' // due date of task
    },
    {
        item: 'goto clg',
        dueDate: '3/3/2023'
    }
];

// Call function to show items when page loads
displayItems();


// Function to add a new todo item
function addTodo(){

    // Get input field value (task name)
    let inputElement = document.querySelector("#todo-input");

    // Get date field value
    let dateElement = document.querySelector("#todo-date");

    // Store values in variables
    let todoItem = inputElement.value;
    let todoDate = dateElement.value;

    // Add new object into todoList array
    todoList.push({
        item: todoItem,
        dueDate: todoDate
    });

    // Clear input fields after adding
    inputElement.value = '';
    dateElement.value = '';

    // Update UI (display updated list)
    displayItems();
}


// Function to display all todo items on screen
function displayItems(){

    // Select container where todos will be shown
    let containerElement = document.querySelector('.todo-container');

    // Store HTML content here
    let newHtml = '';

    // Loop through todoList array
    for(let i = 0; i < todoList.length; i++){

        // Get each item's data
        let item = todoList[i].item;
        let dueDate = todoList[i].dueDate;

        // Add HTML for each todo item
        newHtml += `
            <span>${item}</span> 
            <span>${dueDate}</span>

            <!-- Delete button -->
            <button class="btn-delete"
                onClick="todoList.splice(${i},1); displayItems();">
                Delete
            </button>
        `;
    }

    // Show all todos inside container
    containerElement.innerHTML = newHtml;
}