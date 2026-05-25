const addBtn = document.getElementById("addBtn");
const noteInput = document.getElementById("noteInput");
const noteList = document.getElementById("noteList");

addBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (text !== "") {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    noteList.appendChild(li);

    noteInput.value = "";
  }
});
