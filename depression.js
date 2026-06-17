// let answers = {};

// function selectAnswer(btn, question, value) {

//     answers[question] = value;

//     let buttons = btn.parentElement.querySelectorAll("button");
//     buttons.forEach(b => b.classList.remove("selected"));

//     btn.classList.add("selected");
// }

// function calculateScore() {

//     let score = 0;

//     for (let key in answers) {
//         score += answers[key];
//     }

//     let result = "";

//     if (score <= 2) {
//         result = "Low signs of depression 🙂";
//     } else if (score <= 5) {
//         result = "Moderate signs of depression ⚠️";
//     } else {
//         result = "High signs of depression. Please talk to someone ❤️";
//     }

//     document.getElementById("result").innerText = result;
// }


let answers = {};

function selectAnswer(btn, question, value) {
    answers[question] = value;

    let buttons = btn.parentElement.querySelectorAll("button");
    buttons.forEach(b => b.classList.remove("selected"));

    btn.classList.add("selected");
}

function calculateScore() {

   
    if (Object.keys(answers).length < 8) {
        alert("Please answer all questions 😊");
        return;
    }

    let score = 0;

    for (let key in answers) {
        score += answers[key];
    }

    let result = "";

    if (score <= 2) {
        result = "Low signs of depression 🙂";
    } 
    else if (score <= 5) {
        result = "Moderate signs of depression ⚠️";
    } 
    else {
        result = "High signs of depression. Please talk to someone ❤️";

        
        setTimeout(() => {
            window.location.href = "solution.html";
        }, 2000);
    }

    document.getElementById("result").innerText = result;
}