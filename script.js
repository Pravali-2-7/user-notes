const notes = document.getElementById("notes");
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");

window.addEventListener("load", () => {
    const savedNotes = localStorage.getItem("userNotes");
    if (savedNotes) notes.value = savedNotes;
});

saveBtn.addEventListener("click", () => {
    if (notes.value.trim() !== "") {
        localStorage.setItem("userNotes", notes.value);
        alert("Notes saved!");
    } else {
        alert("Cannot save empty notes!");
    }
});

loadBtn.addEventListener("click", () => {
    const savedNotes = localStorage.getItem("userNotes");
    if (savedNotes) {
        notes.value = savedNotes;
    } else {
        alert("No notes found!");
    }
});

clearBtn.addEventListener("click", () => {
    localStorage.removeItem("userNotes");
    notes.value = "";
    alert("Notes cleared!");
});
