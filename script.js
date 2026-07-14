console.log("JS CONNECTED");

const input = document.getElementById("tasksInput");
const noteInput = document.getElementById("noteInput");
const addButton = document.getElementById("confirmationButton");

const list = document.getElementById("taskList");

const counter = document.getElementById("counter");
const completedCounter = document.getElementById("completedCounter");
const remainingCounter = document.getElementById("remainingCounter");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const message = document.getElementById("message");
const result = document.getElementById("result");

const clearCompleted =
document.getElementById("clearCompleted");


// Edit system

const editBox = document.getElementById("editBox");
const editInput = document.getElementById("editInput");
const editNoteInput = document.getElementById("editNoteInput");

const saveEdit = document.getElementById("saveEdit");
const cancelEdit = document.getElementById("cancelEdit");



let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let editingIndex = null;

let deletedTask = null;

let messageTimer;



function showMessage(text){

    message.textContent = text;

    clearTimeout(messageTimer);

    messageTimer = setTimeout(()=>{

        message.textContent="";

    },2000);

}




function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}





function updateStats(){


    let completed =
    tasks.filter(task=>task.completed).length;



    counter.textContent =
    tasks.length;


    completedCounter.textContent =
    completed;


    remainingCounter.textContent =
    tasks.length-completed;



    let percentage = 0;


    if(tasks.length > 0){

        percentage =
        Math.round(
            (completed/tasks.length)*100
        );

    }



    progressBar.style.width =
    percentage+"%";


    progressText.textContent =
    percentage+"% Completed";


}





function render(){


    list.innerHTML="";



    if(tasks.length===0){

        list.innerHTML =
        "<p>No tasks yet 🚀</p>";

        updateStats();

        return;

    }




    tasks.forEach((task,index)=>{


        let div =
        document.createElement("div");


        div.className="task";



        let checkbox =
        document.createElement("input");


        checkbox.type="checkbox";


        checkbox.checked =
        task.completed;



        checkbox.addEventListener(
        "change",
        ()=>{


            task.completed =
            checkbox.checked;


            saveTasks();

            render();


        });





        let title =
        document.createElement("span");


        title.className="task-title";


        title.textContent =
        task.name;



        if(task.completed){

            title.style.textDecoration =
            "line-through";

        }




        let note =
        document.createElement("span");


        note.className="task-info";


        note.textContent =
        "Note: "+task.note;





        let date =
        document.createElement("span");


        date.className="task-info";


        date.textContent =
        "Created: "+task.date;






        let edit =
        document.createElement("button");


        edit.textContent="Edit";


        edit.className="edit-btn";



        edit.onclick=()=>{


            editingIndex=index;


            editInput.value =
            task.name;


            editNoteInput.value =
            task.note;



            editBox.classList.remove(
                "hidden"
            );


        };







        let del =
        document.createElement("button");


        del.textContent="Delete";


        del.className="delete-btn";



        del.onclick=()=>{


            deletedTask =
            {
                task:task,
                index:index
            };


            tasks.splice(index,1);


            saveTasks();

            render();


            showMessage(
            "Task deleted 🗑️"
            );


            setTimeout(()=>{


                if(deletedTask){


                    let undo =
                    document.createElement("button");


                    undo.textContent=
                    "Undo";


                    undo.className="undo";


                    message.appendChild(undo);



                    undo.onclick=()=>{


                        tasks.splice(
                            deletedTask.index,
                            0,
                            deletedTask.task
                        );


                        deletedTask=null;


                        saveTasks();

                        render();

                        showMessage(
                        "Task restored"
                        );


                    };


                }


            },100);



        };




        div.appendChild(checkbox);

        div.appendChild(title);

        div.appendChild(note);

        div.appendChild(date);

        div.appendChild(edit);

        div.appendChild(del);



        list.appendChild(div);



    });



    updateStats();


}






addButton.onclick=()=>{


    if(input.value.trim()===""){

        result.textContent =
        "Enter a task first";

        return;

    }




    tasks.push({

        name:input.value,

        note:noteInput.value,

        date:new Date()
        .toLocaleDateString(),

        completed:false

    });



    saveTasks();

    render();


    showMessage(
    "Task added successfully ✅"
    );


    input.value="";

    noteInput.value="";


};







saveEdit.onclick=()=>{


    if(editingIndex!==null){


        tasks[editingIndex].name =
        editInput.value;


        tasks[editingIndex].note =
        editNoteInput.value;



        saveTasks();

        render();



        editingIndex=null;


        editBox.classList.add(
        "hidden"
        );


        showMessage(
        "Task updated ✏️"
        );

    }


};







cancelEdit.onclick=()=>{


    editingIndex=null;


    editBox.classList.add(
    "hidden"
    );


};







clearCompleted.onclick=()=>{


    tasks =
    tasks.filter(
    task=>!task.completed
    );


    saveTasks();

    render();


    showMessage(
    "Completed tasks cleared"
    );


};







// PWA

if("serviceWorker" in navigator){

    navigator.serviceWorker.register(
        "service-worker.js"
    );

}






render();