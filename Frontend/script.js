const list = document.getElementById("list");

async function loadTodos() {
    const response = await fetch("/todos");
    const todos = await response.json();

    list.innerHTML = "";

    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.textContent = todo.task + " ";

        if (todo.done) {
            li.style.textDecoration = "line-through";
        } else {
            const doneBtn = document.createElement("button");
            doneBtn.textContent = "Done";
            doneBtn.addEventListener("click", async () => {
                await fetch(`/todos/${todo.id}/done`, { method: "PATCH" });
                loadTodos();
            });
            li.appendChild(doneBtn);
        }

        list.appendChild(li);
    });
}

loadTodos();