const PASSWORD = "admin123";

const loginContainer = document.getElementById("loginContainer");
const appContainer = document.getElementById("appContainer");
const passwordInput = document.getElementById("password");
const notesContainer = document.getElementById("notesContainer");
const noteInput = document.getElementById("noteInput");
const searchBox = document.getElementById("searchBox");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Check login
if(localStorage.getItem("loggedIn") === "true"){
    loginContainer.style.display = "none";
    appContainer.style.display = "block";
    displayNotes();
}

// Login
function login(){

    if(passwordInput.value === PASSWORD){

        localStorage.setItem("loggedIn","true");

        loginContainer.style.display="none";
        appContainer.style.display="block";

        displayNotes();

    }else{

        alert("Incorrect Password!");

    }

}

// Logout
function logout(){

    localStorage.removeItem("loggedIn");

    location.reload();

}

// Add Note
function addNote(){

    const text = noteInput.value.trim();

    if(text===""){

        alert("Please write a note.");

        return;

    }

    notes.unshift({

        id:Date.now(),

        text:text,

        pinned:false

    });

    saveNotes();

    noteInput.value="";

}

// Save Notes
function saveNotes(){

    localStorage.setItem("notes",JSON.stringify(notes));

    displayNotes();

}

// Display Notes
function displayNotes(){

    notesContainer.innerHTML="";

    notes.sort((a,b)=>b.pinned-a.pinned);

    notes.forEach(note=>{

        const card=document.createElement("div");

        card.className="note-card";

        card.innerHTML=`

        <h3>${note.pinned ? "📌 Pinned" : "📝 Note"}</h3>

        <p>${note.text}</p>

        <div class="note-actions">

        <button class="pin-btn" onclick="pinNote(${note.id})">

        ${note.pinned ? "Unpin":"Pin"}

        </button>

        <button class="edit-btn" onclick="editNote(${note.id})">

        Edit

        </button>

        <button class="delete-btn" onclick="deleteNote(${note.id})">

        Delete

        </button>

        </div>

        `;

        notesContainer.appendChild(card);

    });

}

// Delete
function deleteNote(id){

    notes = notes.filter(note=>note.id!==id);

    saveNotes();

}

// Edit
function editNote(id){

    const note=notes.find(n=>n.id===id);

    const updated=prompt("Edit Note",note.text);

    if(updated!==null && updated.trim()!==""){

        note.text=updated;

        saveNotes();

    }

}

// Pin
function pinNote(id){

    const note=notes.find(n=>n.id===id);

    note.pinned=!note.pinned;

    saveNotes();

}

// Search
function searchNotes(){

    const value=searchBox.value.toLowerCase();

    const cards=document.querySelectorAll(".note-card");

    cards.forEach(card=>{

        const text=card.innerText.toLowerCase();

        if(text.includes(value)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

}

// Dark Mode
function toggleDarkMode(){

    document.body.classList.toggle("dark");

}