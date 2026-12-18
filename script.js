
// =====================================
// CS MEMORY MATCH - TWO STUDENTS GAME
// =====================================


// PROGRAMMING ICONS

const icons = [
    {name:"GitHub", img:"https://cdn.simpleicons.org/github/181717"},
    {name:"Java", img:"https://cdn.simpleicons.org/openjdk/ED8B00"},
    {name:"HTML", img:"https://cdn.simpleicons.org/html5/E34F26"},
    {name:"Python", img:"https://cdn.simpleicons.org/python/3776AB"},
    {name:"C++", img:"https://cdn.simpleicons.org/cplusplus/00599C"},
    {name:"JavaScript", img:"https://cdn.simpleicons.org/javascript/F7DF1E"},
    {name:"Eclipse", img:"https://cdn.simpleicons.org/eclipseide/2C2255"},
    {name:"CSS", img:"https://cdn.simpleicons.org/css/663399"},
    {name:"React", img:"https://cdn.simpleicons.org/react/61DAFB"},
    {name:"MySQL", img:"https://cdn.simpleicons.org/mysql/4479A1"}
];


// LEVEL SETTINGS

const levels = [
    {name:"EASY", pairs:4},
    {name:"MEDIUM", pairs:6},
    {name:"HARD", pairs:10}
];


// GAME VARIABLES

let groupName = "";
let studentName = "";

let currentStudent = 0;
let currentLevel = 0;

let attempts = 0;
let matches = 0;
let totalAttempts = 0;

let levelResults = [0, 0, 0];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let students = [];
let studentData = [];

let matchNumber = 1;


// LOAD PREVIOUS MATCH RESULTS

let matchResults = JSON.parse(
    localStorage.getItem("CSStudentWinners") || "[]"
);


// =====================================
// UPDATE MATCH NUMBER
// =====================================

function updateMatchLabel() {

    document.getElementById("matchLabel").innerText =
        "MATCH " + matchNumber +
        " - STUDENT " + (currentStudent + 1);
}


// =====================================
// START GAME
// =====================================

function startGame() {

    groupName = document.getElementById("groupName").value.trim();

    studentName = document.getElementById("studentName").value.trim();

    if (groupName === "" || studentName === "") {

        alert("Please enter Group Name and Student Name!");

        return;
    }

    // Save student information

    students[currentStudent] = {
        name: studentName,
        group: groupName
    };

    // Reset student game data

    currentLevel = 0;

    attempts = 0;
    matches = 0;
    totalAttempts = 0;

    levelResults = [0, 0, 0];

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    document.getElementById("welcomeScreen")
        .classList.add("hidden");

    document.getElementById("gameScreen")
        .classList.remove("hidden");

    document.getElementById("matchDisplay").innerText =
        "MATCH NUMBER: " + matchNumber;

    document.getElementById("groupDisplay").innerText =
        "GROUP NAME: " + groupName;

    document.getElementById("studentDisplay").innerText =
        "STUDENT NAME: " + studentName;

    loadLevel();
}


// =====================================
// LOAD LEVEL
// =====================================

function loadLevel() {

    attempts = 0;
    matches = 0;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    const level = levels[currentLevel];

    document.getElementById("levelTitle").innerText =
        "LEVEL " + (currentLevel + 1) + " - " + level.name;

    document.getElementById("levelNumber").innerText =
        currentLevel + 1;

    document.getElementById("attempts").innerText = 0;

    document.getElementById("matches").innerText = 0;

    document.getElementById("message").innerText = "";

    document.getElementById("nextButton")
        .classList.add("hidden");

    const board = document.getElementById("gameBoard");

    board.innerHTML = "";

    // Select icons

    let selectedIcons = icons.slice(0, level.pairs);

    let cards = [...selectedIcons, ...selectedIcons];

    // Shuffle cards

    cards.sort(() => Math.random() - 0.5);

    // Create cards

    cards.forEach(item => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.dataset.name = item.name;

        card.innerText = "?";

        card.addEventListener("click", function() {

            flipCard(card, item);

        });

        board.appendChild(card);

    });
}


// =====================================
// FLIP CARD
// =====================================

function flipCard(card, item) {

    if (
        lockBoard ||
        card.classList.contains("matched") ||
        card === firstCard
    ) {

        return;
    }

    card.innerHTML =
        `<img src="${item.img}" alt="${item.name}">`;

    if (!firstCard) {

        firstCard = card;

        return;
    }

    secondCard = card;

    // Count attempts

    attempts++;

    totalAttempts++;

    document.getElementById("attempts").innerText =
        attempts;

    checkMatch();
}


// =====================================
// CHECK MATCH
// =====================================

function checkMatch() {

    if (
        firstCard.dataset.name ===
        secondCard.dataset.name
    ) {

        // Correct match

        firstCard.classList.add("matched");

        secondCard.classList.add("matched");

        matches++;

        document.getElementById("matches").innerText =
            matches;

        resetCards();

        if (matches === levels[currentLevel].pairs) {

            levelCompleted();

        }

    } else {

        // Wrong match

        lockBoard = true;

        setTimeout(() => {

            firstCard.innerText = "?";

            secondCard.innerText = "?";

            resetCards();

        }, 1000);

    }
}


// =====================================
// RESET CARDS
// =====================================

function resetCards() {

    firstCard = null;

    secondCard = null;

    lockBoard = false;
}


// =====================================
// LEVEL COMPLETED
// =====================================

function levelCompleted() {

    levelResults[currentLevel] = attempts;

    if (currentLevel < 2) {

        document.getElementById("message").innerText =
            "🎉 LEVEL " + (currentLevel + 1) +
            " COMPLETED!";

        document.getElementById("nextButton")
            .classList.remove("hidden");

    } else {

        // All 3 levels completed

        setTimeout(studentCompleted, 1000);

    }
}


// =====================================
// NEXT LEVEL
// =====================================

function nextLevel() {

    if (currentLevel < 2) {

        currentLevel++;

        loadLevel();

    }
}


// =====================================
// STUDENT COMPLETED
// =====================================

function studentCompleted() {

    // Save student result

    studentData[currentStudent] = {

        name: studentName,

        group: groupName,

        level1: levelResults[0],

        level2: levelResults[1],

        level3: levelResults[2],

        total: totalAttempts

    };

    document.getElementById("gameScreen")
        .classList.add("hidden");

    // First student completed

    if (currentStudent === 0) {

        document.getElementById("completedScreen")
            .classList.remove("hidden");

        document.getElementById("completedStudent").innerText =
            studentName;

        document.getElementById("completedGroup").innerText =
            "Group: " + groupName;

        document.getElementById("completedAttempts").innerText =
            totalAttempts;

        document.getElementById("waitingMessage").innerText =
            "Waiting for Student 2...";

    }

    // Second student completed

    else {

        showMatchWinner();

    }

}


// =====================================
// NEXT STUDENT
// =====================================

function nextStudent() {

    currentStudent = 1;

    document.getElementById("completedScreen")
        .classList.add("hidden");

    document.getElementById("welcomeScreen")
        .classList.remove("hidden");

    document.getElementById("studentName").value = "";

    document.getElementById("groupName").value = "";

    updateMatchLabel();

    document.getElementById("studentName").focus();

}


// =====================================
// COMPARE TWO STUDENTS
// =====================================

function showMatchWinner() {

    const s1 = studentData[0];

    const s2 = studentData[1];

    let winnerIndex = -1;

    if (s1.total < s2.total) {

        winnerIndex = 0;

    }

    else if (s2.total < s1.total) {

        winnerIndex = 1;

    }

    else {

        winnerIndex = -1;

    }

    let winnerName =
        winnerIndex === -1
            ? "TIE"
            : studentData[winnerIndex].name;


    // Save match result

    const result = {

        match: matchNumber,

        student1: s1,

        student2: s2,

        winnerIndex: winnerIndex,

        winner: winnerName

    };

    matchResults.push(result);

    localStorage.setItem(
        "CSStudentWinners",
        JSON.stringify(matchResults)
    );


    // Show dashboard

    document.getElementById("winnerScreen")
        .classList.remove("hidden");

    document.getElementById("winnerTitle").innerText =

        winnerIndex === -1
            ? "MATCH DRAW 🤝"
            : winnerName + " IS THE WINNER! 🏆";


    // Display both students

    const resultBox =
        document.getElementById("matchResult");

    resultBox.innerHTML = "";

    studentData.forEach((student, index) => {

        const card = document.createElement("div");

        card.className = "result-card " +
            (
                winnerIndex === index
                    ? "winner"
                    : "loser"
            );

        const heading = document.createElement("h3");

        heading.textContent = student.name;

        card.appendChild(heading);

        const group = document.createElement("p");

        group.textContent = "Group: " + student.group;

        card.appendChild(group);

        const l1 = document.createElement("p");

        l1.textContent = "Level 1 Attempts: " + student.level1;

        card.appendChild(l1);

        const l2 = document.createElement("p");

        l2.textContent = "Level 2 Attempts: " + student.level2;

        card.appendChild(l2);

        const l3 = document.createElement("p");

        l3.textContent = "Level 3 Attempts: " + student.level3;

        card.appendChild(l3);

        const total = document.createElement("h2");

        total.textContent = "Total Attempts: " + student.total;

        card.appendChild(total);

        const status = document.createElement("p");

        if (winnerIndex === index) {

            status.textContent = "🏆 WINNER";

        }

        else if (winnerIndex === -1) {

            status.textContent = "🤝 TIE";

        }

        else {

            status.textContent = "NOT WINNER";

        }

        status.className =
            winnerIndex === index ? "winner-label" : "";

        card.appendChild(status);

        resultBox.appendChild(card);

    });

}


// =====================================
// NEXT MATCH - TWO NEW STUDENTS
// =====================================

function nextMatch() {

    matchNumber++;

    currentStudent = 0;

    students = [];

    studentData = [];

    document.getElementById("winnerScreen")
        .classList.add("hidden");

    document.getElementById("welcomeScreen")
        .classList.remove("hidden");

    document.getElementById("studentName").value = "";

    document.getElementById("groupName").value = "";

    updateMatchLabel();

    document.getElementById("studentName").focus();

}


// =====================================
// FINAL DASHBOARD
// =====================================

function showFinalDashboard() {

    document.getElementById("winnerScreen")
        .classList.add("hidden");

    document.getElementById("dashboardScreen")
        .classList.remove("hidden");

    const cards =
        document.getElementById("finalWinnerCards");

    const table =
        document.getElementById("finalResults");

    cards.innerHTML = "";

    table.innerHTML = "";


    // Total matches

    document.getElementById("totalMatches").innerText =
        matchResults.length;


    // Display all match winners

    matchResults.forEach(match => {

        const winnerCard = document.createElement("div");

        winnerCard.className = "winner-card";

        const heading = document.createElement("h2");

        heading.textContent =
            "🏆 MATCH " + match.match;

        winnerCard.appendChild(heading);

        const winner = document.createElement("h2");

        winner.textContent =
            match.winner === "TIE"
                ? "MATCH DRAW 🤝"
                : match.winner + " - WINNER";

        winnerCard.appendChild(winner);

        const s1 = document.createElement("p");

        s1.textContent =
            match.student1.name + " (" +
            match.student1.group + "): " +
            match.student1.total + " Attempts";

        winnerCard.appendChild(s1);

        const s2 = document.createElement("p");

        s2.textContent =
            match.student2.name + " (" +
            match.student2.group + "): " +
            match.student2.total + " Attempts";

        winnerCard.appendChild(s2);

        cards.appendChild(winnerCard);


        // Display both students in table

        [match.student1, match.student2].forEach(
            (student, index) => {

                const row = document.createElement("tr");

                const status =
                    match.winnerIndex === -1
                        ? "TIE"
                        : match.winnerIndex === index
                            ? "WINNER"
                            : "LOST";

                const values = [

                    match.match,

                    student.group,

                    student.name,

                    student.level1,

                    student.level2,

                    student.level3,

                    student.total,

                    status

                ];

                values.forEach(value => {

                    const cell = document.createElement("td");

                    cell.textContent = value;

                    row.appendChild(cell);

                });

                table.appendChild(row);

            }
        );

    });

}


// =====================================
// CONTINUE FROM FINAL DASHBOARD
// =====================================

function continueFromDashboard() {

    nextMatch();

    document.getElementById("dashboardScreen")
        .classList.add("hidden");

    document.getElementById("welcomeScreen")
        .classList.remove("hidden");

}


// =====================================
// RESET COMPLETE COMPETITION
// =====================================

function resetCompetition() {

    const confirmReset = confirm(
        "Are you sure you want to delete all match results?"
    );

    if (!confirmReset) return;

    localStorage.removeItem("CSStudentWinners");

    matchResults = [];

    students = [];

    studentData = [];

    currentStudent = 0;

    matchNumber = 1;

    location.reload();

}


// =====================================
// INITIAL PAGE SETUP
// =====================================

updateMatchLabel();
