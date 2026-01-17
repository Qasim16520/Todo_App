const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");
const count = document.getElementById("count");
const dateEl = document.getElementById("date");


dateEl.textContent = new Date().toLocaleDateString(undefined, {
  weekday: "long",
  month: "short",
  day: "numeric"
});

function updateCount() {
  const total = list.children.length;
  count.textContent = `${total} task${total !== 1 ? "s" : ""}`;
}

function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");

  li.setAttribute("data-tooltip", "✏️ Double-click on word to edit");

  const span = document.createElement("span");
  span.textContent = text;

  // 🔥 DOUBLE CLICK TO EDIT
  span.addEventListener("dblclick", () => {
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = span.textContent;
    editInput.style.flex = "1";

    li.replaceChild(editInput, span);
    editInput.focus();

    function saveEdit() {
      span.textContent = editInput.value.trim() || span.textContent;
      li.replaceChild(span, editInput);
    }

    editInput.addEventListener("blur", saveEdit);
    editInput.addEventListener("keydown", e => {
      if (e.key === "Enter") saveEdit();
    });
  });

  const actions = document.createElement("div");
  actions.className = "actions";

  const doneBtn = document.createElement("button");
  doneBtn.className = "icon-btn check";
  doneBtn.innerHTML = "✔";
  doneBtn.onclick = () => li.classList.toggle("completed");

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "icon-btn";
  deleteBtn.innerHTML = "✖";
  deleteBtn.onclick = () => {
    li.remove();
    updateCount();
  };

  actions.append(doneBtn, deleteBtn);
  li.append(span, actions);
  list.appendChild(li);

  input.value = "";
  updateCount();
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") addTodo();
});
