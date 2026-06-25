const inputBox = document.getElementById('inputBox')
const addBtn = document.getElementById('addBtn')
const todolist = document.getElementById('toDoList')

let editTodo = null;

//function to add todo
addToDo = () => {
    const inputText = inputBox.value.trim();
    if (inputText.length <= 0) {
        alert("kuch to Likhle ")
        return false;
    }

    if (addBtn.value === "Edit") {
        editTodo.target.previousElementSibling.innerHTML = inputText;
        addBtn.value = "Add"
        inputBox.value = ""
    }
    else {
        //creating p tag
        const li = document.createElement("li");
        const p = document.createElement("p")
        p.innerHTML = inputText;
        li.appendChild(p);



        // creating edit button
        const editBtn = document.createElement("button")
        editBtn.innerText = "Edit"
        editBtn.classList.add("btn", "edit");
        li.appendChild(editBtn)

        // creating delete button
        const deleteBtn = document.createElement("button")
        deleteBtn.innerText = "Remove"
        deleteBtn.classList.add("btn", "delete");
        li.appendChild(deleteBtn)


        todolist.appendChild(li)
        inputBox.value = "";
    }


}

//function to update todo
const updateTodo = (e) => {
    console.log(e.target.innerHTML);
    if (e.target.innerHTML === "Remove") {
        todolist.removeChild(e.target.parentElement);

    }

    if (e.target.innerHTML === "Edit") {
        inputBox.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value = "Edit";
        editTodo = e;
    }

}

todolist.addEventListener('click', updateTodo)
addBtn.addEventListener('click', addToDo)