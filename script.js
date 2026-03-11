// ===================== GPA Calculator =====================
function calculateGPA() {
    let credits = document.getElementById("credits").value;
    let grade = document.getElementById("grade").value.toUpperCase();

    if(credits === "" || grade === "") {
        alert("Please enter both credits and grade!");
        return;
    }

    let gradePoint = 0;

    switch(grade) {
        case "A": gradePoint = 4; break;
        case "B": gradePoint = 3; break;
        case "C": gradePoint = 2; break;
        case "D": gradePoint = 1; break;
        case "F": gradePoint = 0; break;
        default:
            alert("Invalid grade! Use A, B, C, D, F");
            return;
    }

    // GPA = gradePoint (single course example)
    let gpa = gradePoint;

    document.getElementById("result").innerHTML = "Your GPA: " + gpa;
}

// ===================== Pomodoro Study Timer =====================
let time = 1500; // 25 minutes in seconds
let timerInterval;

function startTimer() {
    clearInterval(timerInterval); // prevent multiple timers
    timerInterval = setInterval(function(){
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerHTML =
            minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

        time--;

        if(time < 0){
            clearInterval(timerInterval);
            alert("Time's up! Take a break.");
            time = 1500;
            document.getElementById("timer").innerHTML = "25:00";
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    time = 1500;
    document.getElementById("timer").innerHTML = "25:00";
}

// ===================== Dark Mode Toggle =====================
const toggle = document.getElementById("darkModeToggle");

toggle.addEventListener("change", function() {
    document.body.classList.toggle("dark-mode");
});



