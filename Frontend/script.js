const list = document.getElementById("list");

async function loadTodos() {
    const response = await fetch("/todos");
    const todos = await response.json();

    list.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.textContent = todo.task;
        list.appendChild(li);
    });
}
loadTodos(); 