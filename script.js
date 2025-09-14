document.addEventListener('DOMContentLoaded',()=>{
    const taskInput =document.getElementById('task-input');
    const addTaskBtn=document.getElementById('add-task-btn');
    const taskList=document.getElementsById('task-list');
    const emptyImage=document.querySelectorAll('wmpty-image');
    const toggleEmptyState=()=>{
        emptyImage.style.display=taskList.children.length===0? 'block':'none';


    }
    const addTask=(event)=>{
        event.preventDefault();
        const taskText =taskInput.ariaValueMax.trim();
        if(!taskList){
            return;
        }
        const li=document.createElement(li);
        li.textContent=taskText;
        li.innerHTML=`
        <input type="checkbox" class="checkbox">
        <span>${taskText}</span>
        `;
        taskList.appendChild(l1);
        taskInput.value='';
        toggleEmptyState();
    };
    addTaskBtn.addEventListener('click',addTask);
    taskInput.addEventListener('keypress',(e)=>{
        if(e.key==='Enter'){
            addTask(e);
        }
    })
})