// ===================== Safe Student Toolkit JS =====================

// Get DOM elements
const addButton = document.getElementById("addIdeaBtn"); // Add Idea button
const ideaInput = document.getElementById("ideaInput");   // Input box
const ideaList = document.getElementById("ideaList");     // UL for ideas

// Load ideas from localStorage
let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
renderIdeas();

// ===================== Helper Functions =====================

// Render ideas in UL
function renderIdeas() {
    ideaList.innerHTML = "";
    ideas.forEach((idea, index) => {
        const li = document.createElement("li");
        li.textContent = idea; // textContent prevents HTML execution
        ideaList.appendChild(li);
    });
}

// Sanitize input (remove HTML tags)
function sanitizeInput(str) {
    const temp = document.createElement("div");
    temp.textContent = str;
    return temp.innerHTML;
}

// ===================== Add Idea =====================
function addIdea() {
    let newIdea = ideaInput.value.trim(); // Trim spaces

    // Empty input check
    if (newIdea === "") {
        alert("Please enter an idea!");
        return;
    }

    // Max length check
    if (newIdea.length > 200) {
        alert("Idea too long! Max 200 characters.");
        return;
    }

    // Sanitize input
    newIdea = sanitizeInput(newIdea);

    // Duplicate check (case-insensitive)
    if (ideas.some(idea => idea.toLowerCase() === newIdea.toLowerCase())) {
        alert("Duplicate idea! Already exists.");
        return;
    }

    // Add idea
    ideas.push(newIdea);

    // Save to localStorage
    localStorage.setItem("ideas", JSON.stringify(ideas));

    // Render updated list
    renderIdeas();

    // Clear input
    ideaInput.value = "";
}

// ===================== Debounce for rapid clicks =====================
let debounceTimeout;
function handleAddClick() {
    if (debounceTimeout) return;
    addIdea();
    debounceTimeout = setTimeout(() => {
        debounceTimeout = null;
    }, 500); // 0.5s delay between clicks
}

// ===================== Event Listener =====================
addButton.addEventListener("click", handleAddClick);

