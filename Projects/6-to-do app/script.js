const task = document.getElementById("textbox")
const listContainer = document.getElementById("list-container")
const TaskAdd = document.querySelector(".submit button")

function addTask(){
    if (task.value === ""){
        alert("No Task has been mentioned!! Add Some Task and Try Again.")
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = task.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML= "\u00d7";
        li.appendChild(span)
    }
    textbox.value = "";
    saveData();
}


listContainer.addEventListener("click", function(e){
    if(e.target.tagName ==="LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName ==="SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);


function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML=localStorage.getItem("data");
}

showTask()