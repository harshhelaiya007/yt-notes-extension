"use strict";
document.addEventListener('DOMContentLoaded', function () {
    console.log('YT Notes popup loaded');
    const noteInput = document.getElementById("note");
    const saveBtn = document.getElementById("save");
    const notesList = document.getElementById("notes");
    // Load and display existing notes when popup opens
    renderNotes();
    saveBtn.addEventListener("click", async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        chrome.tabs.sendMessage(tab.id, { type: "GET_TIMESTAMP" }, (response) => {
            if(!noteInput.value !== '') return;
            saveNote(response.time, noteInput.value);
        });
    });
});
function saveNote(time, text) {
    const note = { time, text, id: Date.now() };
    chrome.storage.local.get(["notes"], (res) => {
        const notes = res.notes || [];
        chrome.storage.local.set({ notes: [...notes, note] });
        renderNotes(); // Re-render after saving
    });
}
function renderNotes() {
    const notesList = document.getElementById("notes");
    chrome.storage.local.get(["notes"], (res) => {
        const notes = res.notes || [];
        notesList.innerHTML = ""; // Clear existing list
        notes.forEach((note) => {
            const li = document.createElement("li");
            li.textContent = `${formatTime(note.time)}: ${note.text}`;
            notesList.appendChild(li);
        });
    });
}
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
