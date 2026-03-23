let input = document.getElementById("input");
let button_save = document.getElementById("button_save");
let button_update = document.getElementById("button_update");
let outputs = document.getElementById("outputs");
let empty = document.getElementById("empty");
let notify = document.getElementById("notify");
let add = document.getElementById("add");
let update = document.getElementById("update");
let array = [];

button_save.onclick = function () {
  if (!array.includes(input.value)) {
    if (input.value === "") {
      console.log("Task field  is empty");
      empty.innerText = "Task field is empty";
      empty.style.color = "yellow";
      empty.style.fontSize = "20px";
      empty.style.fontWeight = "bold";
      return;
    }

    let task_box = document.createElement("div");
    let task = document.createElement("p");
    let delete_icon = document.createElement("i");
    let edit_icon = document.createElement("i");
    delete_icon.className = "fa-regular fa-circle-xmark";
    edit_icon.className = "fa-regular fa-pen-to-square";
    delete_icon.style.right = "0";
    delete_icon.style.top = "50%";
    delete_icon.style.transform = "translate(-50%, -50%)";
    delete_icon.style.cursor = "pointer";
    delete_icon.style.color = "red";

    edit_icon.style.right = "5%";
    edit_icon.style.top = "50%";
    edit_icon.style.transform = "translate(-50%, -50%)";
    edit_icon.style.cursor = "pointer";
    edit_icon.style.color = "yellow";

    empty.innerText = "";
    outputs.appendChild(task_box);

    task_box.appendChild(task);
    task_box.appendChild(delete_icon);
    task_box.appendChild(edit_icon);

    task_box.style.background = "steelblue";
    task_box.style.padding = "10px 80px 10px 20px ";
    task_box.style.fontSize = "20px ";

    task_box.style.position = "relative";
    delete_icon.style.position = "absolute";
    edit_icon.style.position = "absolute";

    task.innerText = input.value;

    add.style.opacity = "1";

    add.style.right = "3%";

    setTimeout(function () {
      add.style.opacity = "0";
      add.style.right = "0";
    }, 2000);
    array.push(input.value);
    console.log(array);
    input.value = "";

    delete_icon.onclick = function () {
      array.splice(this, 1);
      task_box.remove();

      notify.style.opacity = "1";
      notify.style.right = "3%";

      setTimeout(function () {
        notify.style.right = "0";
        notify.style.opacity = "0";
      }, 2000);
    };

    edit_icon.onclick = function () {
      input.value = task.innerText;

      button_update.style.display = "block";
      button_update.onclick = function () {
        update.style.opacity = "1";
        update.style.right = "3%";

        setTimeout(function () {
          update.style.right = "0";
          update.style.opacity = "0";
        }, 2000);

        task.innerText = input.value;
        button_update.style.display = "none";

        input.value = "";
      };
    };
  } else {
    console.log("Task already exist");
    empty.innerText = "Task already exist";
    empty.style.color = "red";
    empty.style.fontSize = "20px";
    empty.style.fontWeight = "bold";
  }
};
