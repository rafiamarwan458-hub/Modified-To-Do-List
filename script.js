document.addEventListener('DOMContentLoaded', loadTask);

function saveTasks(TaskArray){
    localStorage.setItem('tasks', JSON.stringify(TaskArray));
}

function getTask(){
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveNewTasks(task){
    const tasks = getTask();
    tasks.push({text: task ,completed: false});
    saveTasks(tasks);
}

function loadTask(){
    const tasks = getTask();
    tasks.forEach(t => {
        addTask(t.text, t.completed)
    });
}

let task_input = document.getElementById("task_input");
let error_span = document.getElementById("error_span");
let filters = document.getElementById("filter");


function handleSubmit(e){
    let input = task_input.value.trim();
    e.preventDefault();
    let valid = true;
    if(input === ""){
        task_input.style.border = "2px solid red";
        error_span.textContent = "Please enter a task.";
        error_span.style.color = "red";
        valid = false;
        return valid;
    }

    let tasks = getTask();
    let duplicate = false;
    for(let i = 0;i<tasks.length;i++){
        if(tasks[i].text.toLowerCase() === input.toLowerCase()){
            duplicate = true;
        }
    }

    if(duplicate){
        task_input.style.border = '2px solid red';
        error_span.textContent = 'This task already exists.';
        error_span.style.color = "red";
        valid = false;
        return valid;
    }

    task_input.style.border = "none";
    error_span.textContent = "";
    addTask(input);
    saveNewTasks(input);
    task_input.value = "";
    valid = true;
    return valid;
}

let filterCreated = false;
let all_btn, pending_btn, complete_btn, clear_btn;

function addTask(input, completed = false){
    
    createFilterBtns();

    let tasks = document.querySelector(".task");

    let li = document.createElement("li");
    let textspan = document.createElement("span");
    textspan.style.transition = "all 0.3s ease";
    textspan.id = "text_span";
    textspan.textContent = input;
    li.appendChild(textspan)

    let cross = document.createElement("button");
    cross.textContent = "X";
    cross.style.padding = "5px 10px";
    cross.style.borderRadius = "5px"
    cross.style.boxShadow = "0 1px 2px rgba(0, 0, 0, 0.54)";
    cross.style.fontWeight = "bold";
    cross.id = "cross";
    li.appendChild(cross);

    tasks.appendChild(li);

    setTimeout(() => {
        li.classList.add("show");
    },300)



    cross.addEventListener('click',() => {
        li.classList.add("remove")

        setTimeout(() => {
            li.remove();
            removeTask(textspan.textContent);

            let items = document.querySelectorAll(".task li")
            if(items.length === 0){
                filters.innerHTML = "";
                filterCreated = false;
            }
        },800);
    });



    li.addEventListener('click',(e) => {
        if(e.target === cross){
            return;
        }
        textspan.style.textDecoration = (textspan.style.textDecoration === "line-through" ? "none" : "line-through");
        updateCompletion(textspan.textContent, textspan.style.textDecoration === "line-through");
        cross.style.textDecoration = "none";
    });
}

function createFilterBtns(){

    if(filterCreated){
        return;
    }

        all_btn = document.createElement("button");
        all_btn.textContent = "All";
        all_btn.style.padding = "5px 10px";
        all_btn.style.fontWeight = "bold";
        all_btn.id = "all_btn";
        filters.appendChild(all_btn);

        pending_btn = document.createElement("button");
        pending_btn.textContent = "Pending";
        pending_btn.style.padding = "5px 10px";
        pending_btn.id = "pending_btn";
        pending_btn.style.fontWeight = "bold";
        filters.appendChild(pending_btn);

        complete_btn = document.createElement("button");
        complete_btn.textContent = "Completed";
        complete_btn.style.padding = "5px 10px";
        complete_btn.id = "complete_btn";
        complete_btn.style.fontWeight = "bold";
        filters.appendChild(complete_btn);

        clear_btn = document.createElement("button");
        clear_btn.textContent = "Clear";
        clear_btn.style.padding = "5px 10px";
        clear_btn.id = "clear_btn";
        clear_btn.style.border = "2px solid black";
        clear_btn.style.fontWeight = "bold";
        filters.appendChild(clear_btn);

        filterCreated = true;

    all_btn.addEventListener('click',() =>{
        let items = document.querySelectorAll(".task li");
        items.forEach(li => {
            li.style.display = "flex";
        });
    });


    pending_btn.addEventListener('click',() => {
        let items = document.querySelectorAll(".task li");
        items.forEach(li => {
            if(li.querySelector("span").style.textDecoration === "line-through"){
                li.style.display = "none";
            }
            else{
                li.style.display = "flex";
            }
        });
    })

    complete_btn.addEventListener('click',() => {
        let items = document.querySelectorAll(".task li");
        items.forEach(li => {
            if(li.querySelector("span").style.textDecoration !== "line-through"){
                li.style.display = "none";
            }
            else{
                li.style.display = "flex";
            }
        });
    })

    clear_btn.addEventListener('click',() => {
        localStorage.removeItem("tasks");
        let items = document.querySelector(".task");
        items.innerHTML = "";
        filters.innerHTML = "";
        filterCreated = false;
    });
}
function updateCompletion(text, completed) {
    const tasks = getTask();
    const updated = tasks.map(t =>
        t.text === text ? { ...t, completed } : t
    );
    saveTasks(updated);
}
function removeTask(text) {
    const tasks = getTask();
    const updated = tasks.filter(t => t.text !== text);
    saveTasks(updated);
}



let body = document.body;
let html = document.documentElement;
let theme_btn = document.getElementById("theme_btn");

function toggleTheme(){
    body.classList.toggle("dark_theme");
    html.classList.toggle("dark_theme");

    if(body.classList.contains("dark_theme")){
    theme_btn.textContent = "🌙 Dark mode";
    }
    else{
        theme_btn.textContent = "☀️ Light mode";
    }
}