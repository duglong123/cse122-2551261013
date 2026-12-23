"use strict";

/**
 * Ứng dụng danh sách việc cần làm.
 * Trạng thái được giữ trong mảng `tasks`; mỗi thao tác cập nhật mảng rồi vẽ lại danh sách.
 */
(function () {
  var form = document.getElementById("todo-form");
  var input = document.getElementById("todo-input");
  var list = document.getElementById("todo-list");
  var remaining = document.getElementById("todo-remaining");

  var nextId = 4;
  var tasks = [
    { id: 1, name: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, name: "Làm bài tập CSS Grid", done: false },
    { id: 3, name: "Quay video OBS nộp bài", done: false }
  ];

  function createTaskItem(task) {
    var item = document.createElement("li");
    item.dataset.id = String(task.id);
    if (task.done) {
      item.classList.add("done");
    }

    var checkbox = document.createElement("button");
    checkbox.type = "button";
    checkbox.className = "o-kiem";
    checkbox.setAttribute("role", "checkbox");
    checkbox.setAttribute("aria-checked", String(task.done));
    checkbox.setAttribute("aria-label", "Đánh dấu hoàn thành: " + task.name);

    var name = document.createElement("span");
    name.className = "ten-viec";
    name.textContent = task.name;

    var remove = document.createElement("button");
    remove.type = "button";
    remove.className = "nut-xoa";
    remove.textContent = "Xoá";
    remove.setAttribute("aria-label", "Xoá công việc: " + task.name);

    item.append(checkbox, name, remove);
    return item;
  }

  function render() {
    list.replaceChildren();

    if (tasks.length === 0) {
      var empty = document.createElement("li");
      empty.className = "task-empty";
      empty.textContent = "Chưa có công việc nào. Hãy thêm việc đầu tiên!";
      list.appendChild(empty);
    } else {
      tasks.forEach(function (task) {
        list.appendChild(createTaskItem(task));
      });
    }

    var pending = tasks.filter(function (task) {
      return !task.done;
    }).length;
    remaining.textContent = "Còn " + pending + " việc chưa hoàn thành";
  }

  function addTask(name) {
    tasks.push({ id: nextId++, name: name, done: false });
    render();
  }

  function toggleTask(id) {
    tasks.forEach(function (task) {
      if (task.id === id) {
        task.done = !task.done;
      }
    });
    render();
  }

  function removeTask(id) {
    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });
    render();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = input.value.trim();
    if (name === "") {
      input.value = "";
      input.focus();
      return;
    }
    addTask(name);
    input.value = "";
    input.focus();
  });

  list.addEventListener("click", function (event) {
    var item = event.target.closest("li[data-id]");
    if (!item) {
      return;
    }
    var id = Number(item.dataset.id);

    if (event.target.closest(".nut-xoa")) {
      removeTask(id);
      input.focus();
      return;
    }

    toggleTask(id);
    var checkbox = list.querySelector('li[data-id="' + id + '"] .o-kiem');
    if (checkbox && event.target.closest(".o-kiem")) {
      checkbox.focus();
    }
  });

  render();
})();
