const todoInput = document.querySelector('.todo-input');
const todoButton = document.querySelector('.todo-button');
const todoList = document.querySelector('.todo-list');



todoButton.addEventListener('click', addTodo);
todoList.addEventListener('click', deleteCheck);




function addTodo(event) {
    if (todoInput.value != "") {
        event.preventDefault();
        // console.log("hii");
        const todoDiv = document.createElement('div');
        todoDiv.classList.add("todo");

        const newTodo = document.createElement('li');
        newTodo.innerText = todoInput.value;
        newTodo.classList.add("todo-item");
        todoDiv.appendChild(newTodo);

        const completedButton = document.createElement('button');
        completedButton.innerHTML = '<i class="bi bi-check-circle-fill"></i>';
        completedButton.classList.add('complete-btn');
        todoDiv.appendChild(completedButton);


        const trashButton = document.createElement('button');
        trashButton.innerHTML = '<i class="bi bi-trash3"></i>';
        trashButton.classList.add('trash-btn');
        todoDiv.appendChild(trashButton);

        todoList.appendChild(todoDiv);

        todoInput.value = "";
        todoInput.focus();
    } else {
        event.preventDefault();
        alert("write something first on the todo");
        todoInput.focus();
    }
}

function deleteCheck(event) {
    const item = event.target;
    if (item.classList[0] === 'trash-btn') {
        const todo = item.parentElement;
        todo.remove();
    }
    if (item.classList[0] === 'complete-btn') {
        const todo = item.parentElement;
        todo.classList.toggle('completed');
        todo.childNodes[1].style.pointerEvents = "none";
        todo.childNodes[0].style.opacity = "0.5";
        todo.childNodes[1].style.opacity = "0.5";
        todo.childNodes[1].innerHTML = '<i class="bi bi-emoji-smile"></i>';
    }
}