
// GET HTML ELEMENTS

var userInput = document.getElementById("userInput");
var chatBox = document.getElementById("chatBox");
var welcome = document.getElementById("welcome");
var newChat = document.getElementById("newChat");


// ADD MESSAGE TO CHAT

function addMessage(text, sender) {

    var message = document.createElement("div");

    message.className = "message " + sender;

    var content = document.createElement("div");

    content.className = "message-content";

    content.textContent = text;

    message.appendChild(content);

    chatBox.appendChild(message);

    return content;

}


// CHATBOT SAMPLE RESPONSES

function getReply(question) {

    var q = question.toLowerCase();

    if (q.includes("route") || q.includes("journey")) {

        return "I can help you with public transport route information across Klang Valley. Please provide your starting point and destination. Specific route recommendations will depend on verified transport information.";

    }

    else if (q.includes("schedule") || q.includes("timetable") || q.includes("time")) {

        return "TransitMate can assist with public transport schedule enquiries across Klang Valley. Please specify the transport service or area you are interested in. Always verify current operating times with the official provider.";

    }

    else if (q.includes("fare") || q.includes("ticket") || q.includes("price")) {

        return "I can help you with public transport ticketing and fare enquiries. Please specify your transport service or journey to find the relevant information.";

    }

    else if (q.includes("hello") || q.includes("hi")) {

        return "Hello! Welcome to TransitMate. I am your public transportation assistant for Klang Valley. How can I help you today?";

    }

    else if (
        q.includes("transport") ||
        q.includes("bus") ||
        q.includes("lrt") ||
        q.includes("mrt")
    ) {

        return "TransitMate provides assistance with public transportation across Klang Valley, including route planning, schedules, ticketing and general transit enquiries. What would you like to know?";

    }

    else {

        return "Thank you for your question! I am TransitMate, your public transportation assistant for Klang Valley. You can ask me about route planning, schedules, ticketing and general transit assistance.";

    }

}


// SEND MESSAGE

function sendMessage() {

    var question = userInput.value.trim();

    if (question === "") {
        return;
    }

    // Hide welcome section

    welcome.style.display = "none";

    // Display user question

    addMessage(question, "user");

    // Clear input field

    userInput.value = "";

    // Get chatbot response

    var answer = getReply(question);

    // Display chatbot response

    addMessage(answer, "bot");

}


// QUICK QUESTION BUTTONS

function askQuestion(question) {

    userInput.value = question;

    sendMessage();

}


// ENTER KEY TO SEND MESSAGE

userInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});


// NEW CONVERSATION

newChat.addEventListener("click", function() {

    chatBox.innerHTML = "";

    welcome.style.display = "block";

    userInput.value = "";

});
