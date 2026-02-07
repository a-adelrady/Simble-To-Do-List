/*
CRUD System
- Create
    Assine arr[arr.linth]

    .push(arr) Add end
    .unshift() Add start
- Read 
    consol.clear consol.table
- Ubdate
    Reassine
- Dleat
    .pop() Reamove last index
    .shift() Reamove first index

    dleat arr[index]; index empty
    .splice(index, count);
*/

// To Do List
let tasks = [];

// For Print or Read Tasks
function showTasks() {
  console.clear();
  console.table(tasks);
}

// For Add Task
function addTask() {
  let taskName = prompt(`Enter Task Name:`);
  tasks.push({
    name: taskName,
    status: "Panding",
  });
  showTasks();
}

// For Remove Task
function removeTask() {
  let index = +prompt(`Enter You Want Task Index Remove.`);

  if (index >= 0 && index < tasks.length) {
    tasks.splice(index, 1);
    showTasks();
  } else {
    console.clear();
    console.log(`Invalid Index`);
  }
}

// For Ubdate Task
function ubdateTask() {
  let index = +prompt(`Enter You Want Task Index Ubdate.`);

  if (index >= 0 && index < tasks.length) {
    let contentUbdate = prompt(`Enter You Want Content Ubdate.`);
    tasks[index].name = contentUbdate;
    showTasks();
  } else {
    console.clear();
    console.log(`Invalid Index`);
  }
}

// For Status Change Task
function togelTaskState() {
  let index = +prompt(`Enter You Want Task Index Change.`);

  if (index >= 0 && index <= tasks.length) {
    if (tasks[index].status == "Panding") {
      tasks[index].status = "Completed";
    } else {
      tasks[index].status = "Panding";
    }
    showTasks();
  } else {
    console.clear();
    console.log(`Invalid Index`);
  }
}

// For Show Completed Tasks
function showCompletedTasks() {
  let completedTask = tasks.filter(function(task) {
    return task.status === "Completed";
  });

  if (completedTask.length > 0) {
    console.clear()
    console.log(`Completed Tasks Only: `);
    console.table(completedTask);
  } else {
    console.clear()
    console.log("No completed tasks.")
  }
}