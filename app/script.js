/* TRANSITMATE CHATBOT
   Frontend - Backend Integration */

/* 1. CONFIGURATION */
const API_URL = (window.location.port === "5500" || window.location.protocol === "file:")
    ? "http://127.0.0.1:5000/chat"   // Live Server or opening the file directly
    : "/chat";                        // served by Flask: laptop, phone, tablet, online

// Chat history storage
const STORAGE_KEY = "transitmateHistory";

/* 2. GET HTML ELEMENTS */
const chatOverlay = document.getElementById("chatOverlay");
const chatWindow = document.getElementById("chatWindow");

const chatSidebar = document.getElementById("chatSidebar");
const chatHistory = document.getElementById("chatHistory");

const chatWelcome = document.getElementById("chatWelcome");
const messagesList = document.getElementById("messagesList");

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const sendButton = document.getElementById("sendButton");

const newChatButton = document.getElementById("newChat");
const closeChatButton = document.getElementById("closeChat");
const historyToggle = document.getElementById("historyToggle");
const sidebarCloseButton = document.getElementById("sidebarClose");

/* 3. CHAT VARIABLES */
let conversations = loadHistory();
let activeConversationId = null;
let isSending = false;

/* 4. LOAD CHAT HISTORY */
function loadHistory() {

    try {

        const savedHistory = localStorage.getItem(STORAGE_KEY);

        return savedHistory ? JSON.parse(savedHistory) : [];

    } catch (error) {

        console.error("Unable to load chat history:", error);

        return [];

    }

}

/* SAVE CHAT HISTORY */
function saveHistory() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(conversations)
        );

    } catch (error) {

        console.error("Unable to save chat history:", error);

    }

}

/* 5. GET ACTIVE CONVERSATION */
function getActiveConversation() {

    return conversations.find(
        chat => chat.id === activeConversationId
    );

}

/* 6. CREATE NEW CONVERSATION */
function createConversation(question) {

    const conversation = {

        id: Date.now().toString(),

        title: question.length > 35
            ? question.substring(0, 35) + "..."
            : question,

        messages: [],

        createdAt: new Date().toISOString()

    };

    conversations.unshift(conversation);

    activeConversationId = conversation.id;

    saveHistory();

    renderHistory();

    return conversation;

}

/* 7. RENDER CHAT HISTORY SIDEBAR */
function renderHistory() {

    chatHistory.innerHTML = "";

    if (conversations.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-history";

        emptyMessage.textContent = "Your conversations will appear here.";

        chatHistory.appendChild(emptyMessage);

        return;

    }

    conversations.forEach(conversation => {

        const button = document.createElement("button");

        button.className = "history-item";

        button.textContent = conversation.title;

        button.title = conversation.title;

        if (conversation.id === activeConversationId) {

            button.classList.add("active");

        }

        button.addEventListener("click", function() {

            loadConversation(conversation.id);

        });

        chatHistory.appendChild(button);

    });

}

/* 8. LOAD PREVIOUS CONVERSATION */
function loadConversation(id) {

    activeConversationId = id;

    const conversation = getActiveConversation();

    if (!conversation) return;

    renderHistory();

    renderActiveConversation();

    if (window.innerWidth <= 600) {

        chatWindow.classList.remove("sidebar-open");

    }

}

/* 9. DISPLAY MESSAGE */
function addMessage(message, sender) {

    const messageRow = document.createElement("div");

    messageRow.className = "message-row " + sender;


    const messageBubble = document.createElement("div");

    messageBubble.className = "message-bubble";

    messageBubble.textContent = message.content;


    if (message.isError) {

        messageRow.classList.add("error");

    }

    messageRow.appendChild(messageBubble);

    messagesList.appendChild(messageRow);

    scrollToLatestMessage();

    return messageRow;

}

/* 10. RENDER PREVIOUS MESSAGES */
function renderMessages() {

    messagesList.innerHTML = "";

    const conversation = getActiveConversation();

    if (!conversation) return;

    conversation.messages.forEach(message => {

        addMessage(
            message,
            message.role === "user" ? "user" : "assistant"
        );

    });

}

/* 11. DISPLAY ACTIVE CHAT */
function renderActiveConversation() {

    const conversation = getActiveConversation();

    if (!conversation || conversation.messages.length === 0) {

        chatWelcome.hidden = false;

        messagesList.hidden = true;

        messagesList.innerHTML = "";

        return;

    }

    chatWelcome.hidden = true;

    messagesList.hidden = false;

    renderMessages();

}

/* 12. LOADING MESSAGE */
function showLoadingMessage() {

    const loadingRow = document.createElement("div");

    loadingRow.className =
        "message-row assistant loading-message";


    const bubble = document.createElement("div");

    bubble.className = "message-bubble";


    const loadingText = document.createElement("span");

    loadingText.textContent = "TransitMate is thinking...";


    const dots = document.createElement("div");

    dots.className = "typing-dots";


    for (let i = 0; i < 3; i++) {

        const dot = document.createElement("span");

        dots.appendChild(dot);

    }


    bubble.appendChild(loadingText);

    bubble.appendChild(dots);

    loadingRow.appendChild(bubble);

    messagesList.appendChild(loadingRow);

    scrollToLatestMessage();

    return loadingRow;

}

/* 13. SCROLL TO LATEST MESSAGE */
function scrollToLatestMessage() {

    requestAnimationFrame(() => {

        const chatContent = document.getElementById("chatContent");

        chatContent.scrollTop = chatContent.scrollHeight;

    });

}

/* 14. SEND MESSAGE TO FLASK BACKEND */
async function sendMessage(question = null) {

    if (isSending) return;


    const message = (
        question !== null ? question : chatInput.value
    ).trim();


    if (!message) return;


    // Get or create conversation
    let conversation = getActiveConversation();

    if (!conversation) {

        conversation = createConversation(message);

    }


    // Hide greeting
    chatWelcome.hidden = true;

    messagesList.hidden = false;


    // Clear input
    chatInput.value = "";


    // Save and display user message
    const userMessage = {

        role: "user",

        content: message

    };

    conversation.messages.push(userMessage);

    addMessage(userMessage, "user");

    saveHistory();

    renderHistory();


    // Start loading
    isSending = true;

    sendButton.disabled = true;

    const loadingMessage = showLoadingMessage();


    try {

        // Send question to Flask backend
        const history = conversation.messages
            .slice(0, -1)                  // everything before the message just sent
            .filter(m => !m.isError)
            .slice(-10)                    // last 10 messages only
            .map(m => ({ role: m.role, content: m.content }));
        
        const response = await fetch(API_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({ message: message, history: history })

        });

        // Read backend response
        const data = await response.json();

        // Check HTTP errors
        if (!response.ok) {

            throw new Error(
                data.detail || "Something went wrong. Please try again."
            );

        }

        // Backend returns
        if (!data.reply || typeof data.reply !== "string") {

            throw new Error(
                "The chatbot returned an invalid response. Please try again."
            );

        }

        // Remove loading message
        loadingMessage.remove();


        // Save chatbot answer
        const botMessage = {

            role: "assistant",

            content: data.reply

        };

        conversation.messages.push(botMessage);

        addMessage(botMessage, "assistant");

        saveHistory();


    } catch (error) {

        console.error("Chatbot error:", error);

        // Remove loading message
        loadingMessage.remove();


        let errorText;


        if (error.name === "TypeError") {

            errorText =
                "I'm unable to connect to the TransitMate server right now. Please check whether the backend is running and try again.";

        } else {

            errorText =
                error.message || "Something went wrong. Please try again.";

        }

        // Display error message
        const errorMessage = {

            role: "assistant",

            content: errorText,

            isError: true

        };

        conversation.messages.push(errorMessage);

        addMessage(errorMessage, "error");

        saveHistory();

    }

    finally {

        isSending = false;

        sendButton.disabled = false;

        chatInput.focus();

    }

}

/* 15. QUICK QUESTION FUNCTION */
function askQuestion(question) {

    openChat();

    sendMessage(question);

}

// Keep compatibility with existing onclick calls
window.askQuestion = askQuestion;

/* 16. OPEN CHATBOT */
function openChat() {

    chatOverlay.classList.add("is-open");

    chatOverlay.setAttribute("aria-hidden", "false");

    document.body.classList.add("chat-open");

    renderActiveConversation();

    renderHistory();

    chatInput.focus();

}

/* 17. CLOSE CHATBOT */
function closeChat() {

    chatOverlay.classList.remove("is-open");

    chatOverlay.setAttribute("aria-hidden", "true");

    document.body.classList.remove("chat-open");

    chatWindow.classList.remove("sidebar-open");

}

/* 18. NEW CHAT BUTTON */
newChatButton.addEventListener("click", function() {

    if (isSending) return;

    if (window.innerWidth <= 600) {
        chatWindow.classList.remove("sidebar-open");
    }

    activeConversationId = null;

    chatInput.value = "";

    renderActiveConversation();

    renderHistory();

    chatInput.focus();

});

/* 19. CHAT FORM SUBMISSION */
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendMessage();

});

/* 20. OPEN CHAT BUTTONS */
document.querySelectorAll("[data-open-chat]").forEach(button => {

    button.addEventListener("click", openChat);

});

/* 21. QUICK QUESTION BUTTONS */
document.querySelectorAll("[data-question]").forEach(button => {

    button.addEventListener("click", function() {

        const question = button.dataset.question;

        askQuestion(question);

    });

});

/* 22. CLOSE CHAT BUTTON */
closeChatButton.addEventListener("click", closeChat);

/* 23. CHAT HISTORY TOGGLE */
historyToggle.addEventListener("click", function() {

    if (window.innerWidth <= 600) {

        chatWindow.classList.toggle("sidebar-open");

    } else {

        chatWindow.classList.toggle("sidebar-collapsed");

    }

});

// Close the mobile chat-history drawer and return to the conversation
if (sidebarCloseButton) {
    sidebarCloseButton.addEventListener("click", function() {
        chatWindow.classList.remove("sidebar-open");
        chatInput.focus();
    });
}

// The input remains accessible at the bottom of the screen while the history drawer is open
const chatMain = document.querySelector(".chat-main");

if (chatMain) {
    chatMain.addEventListener("click", function(event) {
        if (
            window.innerWidth <= 600 &&
            chatWindow.classList.contains("sidebar-open") &&
            !event.target.closest("#historyToggle")
        ) {
            chatWindow.classList.remove("sidebar-open");
        }
    });
}

// If the user focuses the message field on mobile, always close history
chatInput.addEventListener("focus", function() {
    if (window.innerWidth <= 600) {
        chatWindow.classList.remove("sidebar-open");
    }
});

/* 24. CLICK OUTSIDE CHAT TO CLOSE */
chatOverlay.addEventListener("click", function(event) {

    if (event.target === chatOverlay) {

        closeChat();

    }

});

/* 25. ESCAPE KEY TO CLOSE */
document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        chatOverlay.classList.contains("is-open")
    ) {

        if (
            window.innerWidth <= 600 &&
            chatWindow.classList.contains("sidebar-open")
        ) {
            chatWindow.classList.remove("sidebar-open");
        } else {
            closeChat();
        }

    }

});

/* 26. INITIALISE CHATBOT */
renderHistory();

renderActiveConversation();

console.log("TransitMate frontend initialized successfully.");
