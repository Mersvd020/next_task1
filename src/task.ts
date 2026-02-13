interface Task {
    id:number;
    title:string;
    isCompleted:boolean;
    description?:string;
    priority: "low" | "medium" | "high";
}


function addTask(tasks:Task[],description:string,title:string):Task[] ;
function addTask(tasks: Task[], description: string = "", title: string): Task[] {
  const newTask: Task = {
    id: tasks.length + 1,
    title,
    isCompleted: false,
    ...(description && { description }),
    priority: description ? "medium" : "low",
  };
  return [...tasks, newTask];
}
    
const toggleTaskStatuss = (tasks:Task[],id:number):Task[] => {
 
    return tasks.map(tsk => 
        tsk.id == id && tsk.description  ?
        {...tsk, isCompleted : !tsk.isCompleted, priority : tsk.description.length > 8 ? "high":"medium"}
        : tsk
    );
 
}

let myTask :Task[] = [];

myTask = addTask(myTask,"not bad","first-task");
myTask = addTask(myTask,"","second-task");
myTask = addTask(myTask," task is too hard","third-task");

console.log("added task :",myTask);

myTask = toggleTaskStatuss(myTask,3);
// myTask = toggleTaskStatuss(myTask,1);

console.log("toggled Task :",myTask);