document.addEventListener('DOMContentLoaded', function() {
    console.log('YT Notes popup loaded');
    
    const noteInput = document.getElementById("note") as HTMLTextAreaElement;
    const saveBtn = document.getElementById("save")!;
    const notesList = document.getElementById("notes")!;
    
    // Load and display existing notes when popup opens
    renderNotes();
    
    saveBtn.addEventListener("click", async () => {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
      chrome.tabs.sendMessage(
        tab.id!,
        { type: "GET_TIMESTAMP" },
        (response) => {
          saveNote(response.time, noteInput.value);
        }
      );
    });
})

function saveNote(time: number, text: string) {
  const note = { time, text, id: Date.now() };

  chrome.storage.local.get(["notes"], (res) => {
    const notes = res.notes || [];
    chrome.storage.local.set({ notes: [...notes, note] });
    renderNotes(); // Re-render after saving
  });
}

function renderNotes() {
  const notesList = document.getElementById("notes")!;
  chrome.storage.local.get(["notes"], (res) => {
    const notes = res.notes || [];
    notesList.innerHTML = ""; // Clear existing list
    
    notes.forEach((note: any) => {
      const li = document.createElement("li");
      li.textContent = `${formatTime(note.time)}: ${note.text}`;
      notesList.appendChild(li);
    });
  });
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
