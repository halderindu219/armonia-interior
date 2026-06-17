function scrollToChecker() {
    document.getElementById("checker").scrollIntoView({ behavior: "smooth" });
}

function checkMood(mood) {
    let message = "";

    switch(mood) {
        case "happy":
            message = "That’s wonderful 🌿 Keep nurturing what makes you feel good.";
            break;
        case "anxious":
            message = "Take a deep breath. Try grounding exercises or short meditation.";
            break;
        case "sad":
            message = "It’s okay to feel this way. Consider journaling or reaching out to someone you trust.";
            break;
        case "stressed":
            message = "Pause. A short break or mindful breathing can help reset your mind.";
            break;
        case "calm":
            message = "Beautiful. Maintain this balance with gratitude and self-care.";
            break;
    }

    document.getElementById("result").innerText = message;
}


let gender = "";

function openModal() {
    document.getElementById("modal").style.display = "block";
}

function selectGender(g) {
    gender = g;
    document.getElementById("step1").style.display = "none";
    document.getElementById("step2").style.display = "block";
}

function goToTest() {
    let name = document.getElementById("username").value.trim();

    // regex: only letters and spaces
    let namePattern = /^[A-Za-z ]+$/;

    if (name === "") {
        alert("Please enter your name 😊");
        return;
    }

    if (!namePattern.test(name)) {
        alert("Name should contain only letters (no numbers or symbols) ❌");
        return;
    }

    localStorage.setItem("userName", name);
    localStorage.setItem("gender", gender);

    window.location.href = "test.html";
}
