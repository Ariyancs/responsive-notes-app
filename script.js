const addNoteBtn = document.getElementById('add-note-btn');
const notesGrid = document.getElementById('notes-grid');

function getNotes() {
    const notesJSON = localStorage.getItem('notes');
    return notesJSON ? JSON.parse(notesJSON) : [];
}

function saveNotes(notes) {
    localStorage.setItem('notes', JSON.stringify(notes));
}

function createNoteElement(id, content) {
    const note = document.createElement('div');
    note.classList.add('note');
    note.setAttribute('data-id', id);

    const header = document.createElement('div');
    header.classList.add('note-header');
    
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '&times;';
    
    header.appendChild(deleteBtn);
    note.appendChild(header);

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('note-content');
    
    const textArea = document.createElement('textarea');
    textArea.classList.add('note-textarea');
    textArea.value = content;
    textArea.placeholder = "Write your notes here...";

    contentDiv.appendChild(textArea);
    note.appendChild(contentDiv);
    
    deleteBtn.addEventListener('click', () => {
        deleteNote(id, note);
    });

    textArea.addEventListener('input', () => {
        updateNote(id, textArea.value);
    });

    return note;
}

function addNote() {
    const notes = getNotes();
    const newNote = {
        id: Date.now(),
        content: ""
    };

    const noteElement = createNoteElement(newNote.id, newNote.content);
    notesGrid.prepend(noteElement);
    
    notes.push(newNote);
    saveNotes(notes);
}

function updateNote(id, newContent) {
    const notes = getNotes();
    const targetNote = notes.find(note => note.id === id);

    if (targetNote) {
        targetNote.content = newContent;
        saveNotes(notes);
    }
}

function deleteNote(id, element) {
    notesGrid.removeChild(element);
    const updatedNotes = getNotes().filter(note => note.id !== id);
    saveNotes(updatedNotes);
}

function init() {
    const notes = getNotes();
    notes.forEach(note => {
        const noteElement = createNoteElement(note.id, note.content);
        notesGrid.appendChild(noteElement);
    });
}

init();

addNoteBtn.addEventListener('click', addNote);
